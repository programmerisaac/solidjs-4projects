
// FILE: src/App.tsx
// PROJECT 7


// FILE: src/App.tsx
import { Route, RouteSectionProps } from '@solidjs/router'; 
// import TodoList from './components/TodoList';
// import BreweryGrid from './components/BreweryGrid';
// import Chat from './components/Chat';
// import PostEditor from './components/PostEditor';

// This is your layout component with navigation
export default function App(props: RouteSectionProps) {
  return (
    <>
      {/* Navigation - always visible */}
      <nav class="flex gap-4 border-b p-4">
        <a href="/">Todo</a>
        <a href="/breweries">Breweries</a>
        <a href="/chat">Chat</a>
        <a href="/posts">Posts</a>
      </nav>

      {/* This renders the matched route */}
      {props.children}
    </>
  );
}







// // // FILE: src/App.tsx
// // PROJECT 6
// import PostEditor from './components/PostEditor';
// export default () => <PostEditor />;





// // FILE: src/App.tsx
// // PROJECT 5
// import Chat from './components/Chat';
// export default () => <Chat />;




// // // FILE: src/App.tsx
// // PROJECT 4
// import BreweryGrid from './components/BreweryGrid';
// export default () => <BreweryGrid />;







// // FILE: src/App.tsx
// // PROJECT 3
// import TodoList from './components/TodoList';
// export default () => <TodoList />;






// PROJECT 2
// // FILE: src/App.tsx

// import { createSignal } from 'solid-js';

// export default function App() {
//   const [count, setCount] = createSignal(0);

//   return (
//     <main class="grid h-screen place-items-center bg-slate-50">
//       <div class="rounded-2xl bg-white p-8 shadow">
//         <h1 class="mb-4 text-2xl font-bold">Solid Counter</h1>
//         <p class="mb-4 text-4xl">{count()}</p>
//         <button
//           onClick={() => setCount(c => c + 1)}
//           class="rounded bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-700"
//         >
//           +
//         </button>
//       </div>
//     </main>
//   );
// }




// PROJECT 1
// // FILE: src/App.tsx

// /**
//  * Main App component with routing configuration
//  * Defines all application routes and wraps pages with Layout
//  */

// import { Route, Router } from '@solidjs/router';
// import { Layout } from './components/layout/Layout';
// import { ProtectedRoute } from './components/ProtectedRoute';
// import { Home } from './pages/Home';
// import { About } from './pages/About';
// import { Contact } from './pages/Contact';
// import { Login } from './pages/Login';
// import { Signup } from './pages/Signup';
// import { Dashboard } from './pages/Dashboard';

// function App() {
//   return (
//     <Router>
//       <Route path="/" component={() => <Layout><Home /></Layout>} />
//       <Route path="/about" component={() => <Layout><About /></Layout>} />
//       <Route path="/contact" component={() => <Layout><Contact /></Layout>} />
//       <Route path="/login" component={Login} />
//       <Route path="/signup" component={Signup} />
//       <Route 
//         path="/dashboard" 
//         component={() => (
//           <ProtectedRoute>
//             <Layout><Dashboard /></Layout>
//           </ProtectedRoute>
//         )} 
//       />
//     </Router>
//   );
// }

// export default App;






// DEFAULT
// import type { Component } from 'solid-js';

// const App: Component = () => {
//   return (
//     <p class="text-4xl text-green-700 text-center py-20">Hello tailwind!</p>
//   );
// };

// export default App;