# Frontend Mentor - Social links profile solution

This is a solution to the [Social links profile challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/social-links-profile-UG32l9m6dQ). Frontend Mentor challenges help you improve your coding skills by building realistic projects. 

## Overview

### The challenge

Users should be able to:
- See hover and focus states for all interactive elements on the page
- View a responsive layout that adapts to different screen sizes.

### Screenshot

![Preview](./preview.jpg)

### Links

- Solution URL: [https://github.com/oAnthonyG/social-links-profile-main](https://github.com/oAnthonyG/social-links-profile-main)
- Live Site URL: [https://social-links-profile-main-mocha-ten.vercel.app/](https://social-links-profile-main-mocha-ten.vercel.app)

## My process

### Built with

- **Semantic HTML5** - Use of `article`, `nav`, and `ul` for better accessibility.
- **CSS Custom Properties** - Centralized management of colors and typography in `:root`.
- **Flexbox** - Card alignment and centering.
- **Mobile-first workflow** - Design conceived primarily for smaller screens.
- **React (Vite)** - Data componentization and management.

### What I learned

In this project, I focused on transforming a static design into a dynamic and scalable component. I learned how to structure data into objects and use the `.map()` method to avoid code repetition (DRY principle).

I practiced **Props Destructuring**, which made communication between components much cleaner:

```jsx
function ProfileCard({ user }) {
  return (
    <article>
       <h1>{user.nome}</h1>
       {/* Passing dynamic data to the child component */}
       <SocialLinks socialLinks={user.socialLinks} />
    </article>
  )
}
```

In CSS, I used smart selectors to keep the HTML clean, without excessive classes:

```css
/* Selecting the first paragraph without needing an extra class. */
.profile-card-header-info p:first-of-type {
  color: var(--Color-active);
  font-weight: bold;
}
```

### Continued development

I intend to continue focusing on:
1. **State Management:** Practicing `useState` in components with complex interactions.
2. **Accessibility:** Deepening my knowledge of ARIA attributes and color contrast.


## Author

- Frontend Mentor - [@oAnthonyG](https://www.frontendmentor.io/profile/oAnthonyG)
- GitHub - [oAnthonyG](https://github.com/oAnthonyG)
