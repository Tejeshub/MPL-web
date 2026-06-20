// Initialize Pendo with an anonymous visitor.
// Empty visitor.id lets the SDK resolve from cookies/localStorage if available,
// otherwise it falls back to a new anonymous visitor.
pendo.initialize({
  visitor: {
    id: ''
  }
});

// Script for navigation bar
