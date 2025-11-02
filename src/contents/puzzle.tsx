import { Puzzle } from '@/model/puzzle';
import cssText from 'data-text:@/style.css';
import type { PlasmoCSConfig } from 'plasmo';
import { useEffect, useRef } from 'react';
import { useStorage } from '@plasmohq/storage/hook';
import type { Config } from '@/types/config';

// Define storage key locally to avoid importing storage utilities
const CONFIG_STORAGE_KEY = 'crossworder:config';

// Default config values (avoid importing DEFAULT_CONFIG to prevent Zod bundling issues)
const DEFAULT_CONFIG: Config = {
  preset: 'default',
  darkMode: false,
  gridSize: 100,
  fontSize: 100,
  colors: {
    pageBackground: '#ffffff',
    gridBackground: '#ffffff',
    gridCellBackground: '#ffffff',
    gridCellText: '#000000',
    gridLineColor: '#000000',
    cluesBackground: '#ffffff',
    cluesText: '#000000',
    activeClueBackground: '#e6f3ff',
    activeClueText: '#000000'
  }
};

// export const getStyle: PlasmoGetStyle = () => {
//   const style = document.createElement("style")
//   style.textContent = `
//     p {
//       background-color: yellow;
//     }
//   `
//   return style
// };

// TODO: Try API endpoint after loading?
// https://www.nytimes.com/svc/crosswords/v6/puzzle/daily/2024-04-23.json

// TODO: Use WCASG Widget: Plugin system for DOM manipulation?
// https://github.com/GabeStah/wcasg-widget?tab=readme-ov-file#pluginaction

export const config: PlasmoCSConfig = {
  matches: ['https://www.nytimes.com/crosswords/game/*']
};

export const getStyle = () => {
  const style = document.createElement('style');
  style.textContent = cssText;
  return style;
};

/**
 * Apply configuration to the puzzle page
 */
function applyConfiguration(config: Config, puzzle: Puzzle) {
  console.log('Applying configuration:', config);

  try {
    const { colors } = config;
    const fontSize = config.fontSize / 100;

    // Remove existing style tag if it exists
    const existingStyle = document.getElementById('crossworder-styles');
    if (existingStyle) {
      existingStyle.remove();
    }

    // Create and inject CSS rules
    const styleTag = document.createElement('style');
    styleTag.id = 'crossworder-styles';
    styleTag.textContent = `
      /* Page and grid backgrounds */
      .pz-game-field {
        background-color: ${colors.pageBackground} !important;
      }
      
      #puzzle {
        background-color: ${colors.gridBackground} !important;
      }

      /* Grid cells - target ALL possible cell selectors */
      rect.xwd__cell:not(.xwd__cell--block),
      .xwd__cell:not(.xwd__cell--block),
      g.xwd__cell__block rect.xwd__cell,
      svg .xwd__cell:not([class*="block"]) {
        fill: ${colors.gridCellBackground} !important;
      }

      /* Grid cell text */
      text.xwd__cell--text,
      .xwd__cell--text,
      g.xwd__cell__block text {
        fill: ${colors.gridCellText} !important;
      }

      /* Black squares stay black */
      .xwd__cell--block,
      rect.xwd__cell--block {
        fill: #000000 !important;
      }

      /* Clues list */
      .xwd__clue-list--wrapper {
        background-color: ${colors.cluesBackground} !important;
        color: ${colors.cluesText} !important;
      }

      .xwd__clue-list--li {
        color: ${colors.cluesText} !important;
        font-size: ${fontSize}em !important;
      }

      .xwd__clue {
        color: ${colors.cluesText} !important;
      }

      /* Active/selected clue */
      .xwd__clue--selected {
        background-color: ${colors.activeClueBackground} !important;
        color: ${colors.activeClueText} !important;
      }

      /* Clue bar font sizes */
      .xwd__clue-bar-desktop--text {
        font-size: ${1.5 * fontSize}em !important;
        font-weight: bold !important;
      }

      .xwd__clue-bar-desktop--number {
        font-size: ${1.3 * fontSize}em !important;
      }

      /* Clue bar background */
      .xwd__clue-bar-desktop {
        background-color: ${colors.cluesBackground} !important;
        color: ${colors.cluesText} !important;
      }
    `;

    document.head.appendChild(styleTag);

    // JavaScript fallback: directly set SVG fill attributes
    // This ensures colors apply even if CSS selectors don't match perfectly
    setTimeout(() => {
      // Grid cells
      const cells = document.querySelectorAll('rect.xwd__cell');
      cells.forEach(cell => {
        if (!cell.classList.contains('xwd__cell--block')) {
          cell.setAttribute('fill', colors.gridCellBackground);
        }
      });

      // Grid cell text
      const texts = document.querySelectorAll('text.xwd__cell--text');
      texts.forEach(text => {
        text.setAttribute('fill', colors.gridCellText);
      });

      console.log(`Applied colors to ${cells.length} cells and ${texts.length} text elements`);
    }, 100);

    // Apply grid size scaling
    const board = puzzle.elements.board;
    if (board) {
      const scale = config.gridSize / 100;
      board.style.transform = `scale(${scale})`;
      board.style.transformOrigin = 'top left';
    }

    // Apply dark mode class if enabled
    if (config.darkMode) {
      document.body.classList.add('crossworder-dark-mode');
    } else {
      document.body.classList.remove('crossworder-dark-mode');
    }

    console.log('Configuration applied successfully');
  } catch (error) {
    console.error('Error applying configuration:', error);
  }
}

const CustomPuzzleComponent = () => {
  const puzzleRef = useRef<Puzzle | null>(null);
  
  // Listen for configuration changes
  const [config] = useStorage<Config>(CONFIG_STORAGE_KEY, DEFAULT_CONFIG);

  function waitForElementToDisplay(selector: string, time: number) {
    const intervalId = setInterval(function () {
      const targetNode = document.getElementById(selector);
      console.log('targetNode', targetNode);
      if (targetNode !== null) {
        clearInterval(intervalId);

        // Once the element is available, observe it
        const localConfig = {
          attributes: true,
          childList: true,
          subtree: true
        };
        const callback = (mutationList, observer) => {
          console.log('mutationList', mutationList);
          for (const mutation of mutationList) {
            if (mutation.type === 'childList') {
              console.log('A child node has been added or removed.');
            } else if (mutation.type === 'attributes') {
              console.log(
                `The ${mutation.attributeName} attribute was modified.`
              );
            }
          }
        };
        const observer = new MutationObserver(callback);
        observer.observe(targetNode, localConfig);
      }
    }, time);
  }

  // Call the function with the ID of your element and check interval in milliseconds
  useEffect(() => {
    let timeoutId: NodeJS.Timeout;
    let intervalId: NodeJS.Timeout;

    const adjustBoardSize = (board: HTMLElement) => {
      const resizeHandler = () => {
        const viewportHeight = window.innerHeight;
        const originalHeight = board.offsetHeight;
        const scaleFactor = viewportHeight / originalHeight;

        board.style.transform = `scale(${scaleFactor})`;
        board.style.transformOrigin = 'top left';
        board.style.position = 'absolute';
        board.style.top = '0';
        board.style.left = '0';
      };

      resizeHandler();
      window.addEventListener('resize', resizeHandler);

      return () => {
        window.removeEventListener('resize', resizeHandler);
      };
    };

    function adjustStylesheetRule(selector: string, newStyles: Record<string, string>) {
      for (const sheet of document.styleSheets) {
        if (sheet.cssRules) {
          for (const rule of Array.from(sheet.cssRules)) {
            if ('selectorText' in rule && rule.selectorText === selector) {
              const styleRule = rule as CSSStyleRule;
              for (const [property, value] of Object.entries(newStyles)) {
                styleRule.style[property as any] = value;
              }
              return;
            }
          }
        }
      }
    }

    // Function to check for the element and execute your effect
    const checkAndExecute = () => {
      const targetNode = document.getElementById('puzzle');
      if (targetNode !== null) {
        clearInterval(intervalId);
        clearTimeout(timeoutId);
        executeEffect(targetNode); // Call the function to execute your effect
      }
    };

    // Execute the effect or logic you want to perform on the element
    const executeEffect = (element: HTMLElement) => {
      // Fetch puzzle data
      const currentDate = new Date().toISOString().split('T')[0];
      const apiURL = `https://www.nytimes.com/svc/crosswords/v6/puzzle/daily/${currentDate}.json`;

      // Fetch API
      fetch(apiURL)
        .then(response => response.json())
        .then(data => {
          console.log(data);
        })
        .catch(error => {
          console.error('Error:', error);
        });

      // Change the fill color dynamically
      // adjustStylesheetRule('.xwd__cell--selected', { fill: '#0000FF' }); // Example: Change to blue
      // adjustStylesheetRule('.xwd__cell--highlighted', { fill: '#ff0073' }); // Example: Change to magenta

      adjustStylesheetRule('.xwd__clue-bar-desktop--text', {
        fontWeight: 'bold',
        fontSize: '1.5em'
      });
      adjustStylesheetRule('.xwd__clue-bar-desktop--number', {
        fontSize: '1.3em'
      });

      // TODO: Add more logic here
      console.log('Element is loaded or five seconds have passed:', element);
      const puzzle = new Puzzle();
      
      // Store puzzle instance for configuration updates
      puzzleRef.current = puzzle;
      // const board = puzzle.elements.root;

      // const cleanup = adjustBoardSize(board);
      //
      // // Cleanup event listener on component unmount
      // return cleanup;

      // Select the necessary elements
      const layoutContainer = document.querySelector('.pz-game-field') as HTMLElement;
      const mainContainer = document.querySelector('.pz-game-field main') as HTMLElement;
      const clueBarAndBoard = puzzle.elements.root;
      const board = puzzle.elements.board;
      const clueBar = puzzle.elements.clueBar;
      const clueLists = puzzle.elements.clueLists;
      const puzzleElement = document.getElementById('puzzle');

      puzzleElement.style.maxWidth = '100%';
      puzzleElement.style.maxHeight = 'none';
      puzzleElement.style.padding = '0';

      clueLists.insertBefore(clueBar, clueLists.firstChild);

      const clueListContainer = document.createElement('div');
      clueListContainer.classList.add('xwd__clue-list-container');
      clueListContainer.style.flexGrow = '1';
      clueListContainer.style.display = 'flex';
      clueListContainer.style.flexDirection = 'column';
      clueListContainer.style.overflowY = 'auto';
      clueListContainer.style.height = '100%';
      clueListContainer.style.width = '100%';

      // Move the clue-list wrappers into the new container
      const clueListWrappers = document.querySelectorAll(
        '.xwd__clue-list--wrapper'
      );
      for (const wrapper of clueListWrappers) {
        clueListContainer.appendChild(wrapper);
      }

      // Append the new container to the clue lists section
      clueLists.appendChild(clueListContainer);

      const clueListWrapperDivs = document.querySelectorAll(
        '.xwd__clue-list--wrapper'
      );
      for (const wrapper of clueListWrapperDivs) {
        if (wrapper instanceof HTMLElement) {
          wrapper.style.flexGrow = '1';
          wrapper.style.overflowY = 'auto';
          wrapper.style.width = '100%';
        }
      }

      // Function to adjust the layout on window resize
      function adjustLayout() {
        const viewportHeight = window.innerHeight;

        // Apply initial styles
        layoutContainer.style.display = 'flex';
        layoutContainer.style.height = '100vh !important';
        layoutContainer.style.margin = '0';
        layoutContainer.style.justifyContent = 'center';
        layoutContainer.style.alignItems = 'center';

        mainContainer.style.height = '100%';

        clueBarAndBoard.style.display = 'flex';
        clueBarAndBoard.style.flexDirection = 'column';
        clueBarAndBoard.style.width = 'auto';
        clueBarAndBoard.style.height = '100vh';

        board.style.flexGrow = '1';
        board.style.position = 'relative';
        board.style.width = 'max-content';
        board.style.height = '100vh';
        board.style.overflow = '';

        clueBar.style.width = '100%';
        clueBar.style.marginBottom = '1em';

        clueLists.style.display = 'flex';
        clueLists.style.flexDirection = '';
        clueLists.style.width = '400px';
        clueLists.style.maxWidth = '400px';
        clueLists.style.height = '100%';
        // clueLists.style.overflowY = 'auto';

        const clueBarHeight = clueBar.offsetHeight;
        const remainingHeight = viewportHeight - clueBarHeight;
      }

      // Initial adjustment
      adjustLayout();

      // Adjust layout on window resize
      // window.addEventListener('resize', adjustLayout);
      
      // Apply initial configuration
      if (config) {
        applyConfiguration(config, puzzle);
      }
    };

    // Set up interval to check for element availability
    intervalId = setInterval(checkAndExecute, 100); // Check every 100ms

    // Set up a five second timeout to ensure execution
    timeoutId = setTimeout(() => {
      clearInterval(intervalId);
      const targetNode = document.getElementById('puzzle');
      executeEffect(targetNode); // Ensure effect runs even if element is null
    }, 5000);

    waitForElementToDisplay('puzzle', 3000);

    // Cleanup function
    return () => {
      clearInterval(intervalId);
      clearTimeout(timeoutId);
    };
  }, []); // Empty array means this effect runs only once after initial render

  // Watch for configuration changes and reapply
  useEffect(() => {
    if (config && puzzleRef.current) {
      console.log('Configuration changed, reapplying...');
      applyConfiguration(config, puzzleRef.current);
    }
  }, [config]);

  return (
    <>
      {/*<div className=''>*/}
      {/*  <span>Custom Puzzle Component</span>*/}
      {/*  <div id='custom-board-wrapper' ref={boardWrapperRef}></div>*/}
      {/*</div>*/}
    </>
  );
};

export default CustomPuzzleComponent;
