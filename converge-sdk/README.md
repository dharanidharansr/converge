# Converge

A beautiful and customizable feedback component for React applications. Collect, analyze, and act on user feedback - all in one place.

## Features

- 🎯 One-line integration
- 🎨 Light and dark theme support
- 🔄 Draggable feedback button
- 📝 Customizable form fields
- 🔒 Firebase authentication support
- 💫 Smooth animations
- 🎭 Elegant UI components

## Installation

```bash
npm install converge
```

## Quick Start

```jsx
import { ConvergeFeedback } from "converge";
import "converge/dist/converge.css";

function App() {
  return (
    <ConvergeFeedback
      projectId="your-project-id"
      firebaseUid="your-firebase-uid"
      apiUrl="https://converge-pfv0.onrender.com" // Optional: defaults to production
      theme="light" // or "dark"
    />
  );
}
```

## Props

| Prop        | Type              | Required | Description                                                    |
| ----------- | ----------------- | -------- | -------------------------------------------------------------- |
| projectId   | string            | Yes      | Your project ID from Converge dashboard                        |
| firebaseUid | string            | Yes      | Firebase user ID for authentication                            |
| apiUrl      | string            | No       | Backend API URL (default: "https://converge-pfv0.onrender.com")|
| theme       | "light" \| "dark" | No       | Theme for the feedback component (default: "light")            |

## Usage

1. Create a project in your [Converge Dashboard](https://converge-dashboard.vercel.app/dashboard)
2. Set up your feedback form with custom fields
3. Copy your project ID and Firebase UID
4. Add the component to your React app
5. Start collecting feedback!

## Form Field Types

- Text input
- Email input
- Multiple choice
- Slider
- Textarea

## Example

```jsx
import { ConvergeFeedback } from "converge";
import "converge/dist/converge.css";

function App() {
  return (
    <div>
      <h1>My Awesome App</h1>
      <ConvergeFeedback
        projectId={import.meta.env.CONVERGE_PROJECT_ID}
        firebaseUid={import.meta.env.FIREBASE_UID}
        apiUrl="https://converge-pfv0.onrender.com"
        theme="dark"
      />
    </div>
  );
}
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Support

For issues and feature requests, please visit our [GitHub repository](https://github.com/dharanidharansr/converge).

## Learn More

For more information on how to use Converge, check out our [documentation](https://converge-dashboard.vercel.app/docs).

