// FILE: src/index.tsx
import { render } from 'solid-js/web';
import { Router, Route } from '@solidjs/router';
import './index.css';
import App from './App';
import TodoList from './components/TodoList';
import BreweryGrid from './components/BreweryGrid';
import Chat from './components/Chat';
import PostEditor from './components/PostEditor';

const root = document.getElementById('root');

if (!root) {
  throw new Error('Root element not found');
}

render(() => (
  <Router root={App}>
    <Route path="/" component={TodoList} />
    <Route path="/breweries" component={BreweryGrid} />
    <Route path="/chat" component={Chat} />
    <Route path="/posts" component={PostEditor} />
  </Router>
), root);




// // FILE: src/index.tsx

// /**
//  * Application entry point
//  * Renders the root App component
//  */
// import { render } from 'solid-js/web';
// import './index.css';
// import App from './App';

// const root = document.getElementById('root');

// if (!root) {
//   throw new Error('Root element not found');
// }

// render(() => <App />, root);



