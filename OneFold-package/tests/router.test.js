// tests/router.test.js

// Minimal mock router implementation for testing parameterised routes, fallback and navigation updates.

class Router {
  constructor(routes, defaultRoute) {
    this.routes = routes;
    this.defaultRoute = defaultRoute;
    this.currentContent = '';
    this.handleHashChange = this.handleHashChange.bind(this);
    if (typeof window !== 'undefined') {
      window.addEventListener('hashchange', this.handleHashChange);
    }
    this.handleHashChange();
  }

  parseHash(hash) {
    if (!hash || hash.length === 0) return '';
    return hash.startsWith('#') ? hash.slice(1) : hash;
  }

  matchRoute(path) {
    for (const route of this.routes) {
      const routeParts = route.path.split('/').filter(Boolean);
      const pathParts = path.split('/').filter(Boolean);
      if (routeParts.length !== pathParts.length) continue;
      const params = {};
      let matched = true;
      for (let i = 0; i < routeParts.length; i++) {
        if (routeParts[i].startsWith(':')) {
          const paramName = routeParts[i].slice(1);
          params[paramName] = pathParts[i];
        } else if (routeParts[i] !== pathParts[i]) {
          matched = false;
          break;
        }
      }
      if (matched) {
        return { component: route.component, params };
      }
    }
    return null;
  }

  handleHashChange() {
    const path = this.parseHash(typeof window !== 'undefined' ? window.location.hash : Router.mockHash);
    const matched = this.matchRoute(path);
    if (matched) {
      this.currentContent = matched.component(matched.params);
    } else {
      this.currentContent = this.defaultRoute.component({});
    }
  }

  getContent() {
    return this.currentContent;
  }

  // For testing in Node environment without window
  static setMockHash(hash) {
    Router.mockHash = hash;
  }
}

// Components for testing
function Home() {
  return 'Home Component';
}

function About() {
  return 'About Component';
}

function User(params) {
  return `User Component with id=${params.id}`;
}

// Test routes
const routes = [
  { path: '/', component: Home },
  { path: '/about', component: About },
  { path: '/user/:id', component: User },
];
const defaultRoute = { path: '/', component: Home };

// Tests
(function runTests() {
  console.log('Starting router tests...');

  // Test 1: Router correctly renders the matching component when hash changes
  Router.setMockHash('#/about');
  const router1 = new Router(routes, defaultRoute);
  console.assert(router1.getContent() === 'About Component', 'Test 1 Failed: Router did not render matching component for #/about');

  // Test 2: Router falls back to default route if hash is unknown
  Router.setMockHash('#/unknown');
  const router2 = new Router(routes, defaultRoute);
  console.assert(router2.getContent() === 'Home Component', 'Test 2 Failed: Router did not fall back to default route for unknown hash');

  // Test 3: Router passes parameters correctly (e.g., #/user/42)
  Router.setMockHash('#/user/42');
  const router3 = new Router(routes, defaultRoute);
  console.assert(router3.getContent() === 'User Component with id=42', 'Test 3 Failed: Router did not pass parameters correctly for #/user/42');

  // Test 4: Router updates content when navigating between routes
  Router.setMockHash('#/');
  const router4 = new Router(routes, defaultRoute);
  console.assert(router4.getContent() === 'Home Component', 'Test 4 Failed: Initial route should be Home');

  Router.setMockHash('#/user/99');
  router4.handleHashChange();
  console.assert(router4.getContent() === 'User Component with id=99', 'Test 4 Failed: Router did not update content to User route');

  Router.setMockHash('#/about');
  router4.handleHashChange();
  console.assert(router4.getContent() === 'About Component', 'Test 4 Failed: Router did not update content to About route');

  console.log('All router tests completed.');
})();