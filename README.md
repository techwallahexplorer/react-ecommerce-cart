# React Shop: A Production-Ready Cart System

This project is a high-performance e-commerce frontend built specifically to handle the common pitfalls of cart management and state synchronization. Instead of just "making it work," the focus was on building a modular system that scales and feels solid to the end user.

## Core Objective

The goal was to build a system that mirrors how a real application handles data. This includes everything from debounced search results to persistent cart states that don't vanish on a page refresh.

## Engineering Choices

- **State Management**: I used the React Context API combined with a useReducer pattern. For a cart system, this is often superior to simple useState because it centralizes all transition logic (adding, removing, updating) into a single, predictable function.
- **Data Integrity**: I avoided storing derived data like totals and item counts. Instead, these are calculated directly from the source of truth in the cart. This eliminates the risk of "stale numbers" where the UI shows one price and the cart holds another.
- **Network Strategy**: Using Vite for the build pipeline and dummyjson for the dataset allowed for a faster development cycle with realistic data like stock levels and ratings.

## How It Works

### Product Browsing and Search
The product list handles fetching, loading, and error states gracefully. Search is debounced by 500ms, ensuring that we aren't hammering the API with every single keystroke.

### The Cart Logic
When you add an item, the system checks if it already exists. If it does, we increment the quantity while respecting the product's actual stock limit. The cart is mirrored to localStorage, so your progress stays with you even if you close the tab.

### Visual Feedback
I implemented skeleton loaders with a shimmer effect to bridge the gap between initial load and data arrival. It makes the transition feel much smoother than a simple spinner.

### Error Handling
A global Error Boundary is in place to catch unexpected client-side crashes, providing a clean fallback rather than a white screen.

## Get Started

Follow these steps to run the project locally.

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Launch the development server**
   ```bash
   npm run dev
   ```

3. **Build for production**
   ```bash
   npm run build
   ```

## Project Structure

- **src/components**: Reusable UI blocks like buttons, cards, and the cart drawer.
- **src/context**: The central brain of the cart system.
- **src/hooks**: Logic for data fetching and debounce timing.
- **src/services**: Clean abstraction for the API layer.
- **src/index.css**: A custom design system built with CSS variables for easy theming.
