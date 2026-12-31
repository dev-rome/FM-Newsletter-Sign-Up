# Newsletter sign-up form with success message

My solution to the [Newsletter sign-up form with success message challenge](https://www.frontendmentor.io/challenges/newsletter-signup-form-with-success-message-3FC1AZbNrv) on Frontend Mentor.

![Frontend Mentor design preview of the newsletter sign-up form](./preview.jpg)

**Status:** in progress. The HTML and CSS are finished; the JavaScript for validation and the success message is next.

## The challenge

Users should be able to:

- [ ] Add their email and submit the form
- [ ] See a success message with their email after successfully submitting the form
- [ ] See a validation message if the field is empty or the email address is not formatted correctly
- [x] View the optimal layout for their device's screen size
- [x] See hover and focus states for all interactive elements on the page

## Built with

- Semantic HTML
- CSS custom properties, Grid and Flexbox
- Mobile-first workflow
- JavaScript, with no frameworks or build step

## Running it locally

Open `index.html` in a browser. There is nothing to install.

## Project structure

```text
├── assets/         Images and Roboto font files
├── css/styles.css  Design tokens and styles
├── design/         JPG designs for mobile, desktop and each state
├── js/script.js    Form behaviour
├── index.html
└── style-guide.md  Colors, fonts and layout widths from the challenge
```

## Design tokens

The tokens in `css/styles.css` use the names and values from the Figma design file.

| Group | Tokens |
| --- | --- |
| Colors | `--white`, `--grey`, `--blue-800`, `--blue-700`, `--red`, `--gradient` |
| Font | `--font-family` |
| Text presets | `--text-preset-1`, `--text-preset-1-mobile`, `--text-preset-2-bold`, `--text-preset-2-regular`, `--text-preset-3` |
| Spacing | `--spacing-100` (8px) to `--spacing-1300` (104px) |

Each text preset sets the weight, size, line height and family together, so it goes on the `font` property:

```css
h1 {
  font: var(--text-preset-1-mobile);
}
```

## Author

- Portfolio - [jeromehaynes.com](https://jeromehaynes.com/)
- GitHub - [@dev-rome](https://github.com/dev-rome)
- Frontend Mentor - [@dev-rome](https://www.frontendmentor.io/profile/dev-rome)
- LinkedIn - [Jerome Haynes](https://www.linkedin.com/in/jerome-haynes/)
- X - [@rome_dev](https://x.com/rome_dev)
