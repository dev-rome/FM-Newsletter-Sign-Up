# Newsletter sign-up form with success message

My solution to the [Newsletter sign-up form with success message challenge](https://www.frontendmentor.io/challenges/newsletter-signup-form-with-success-message-3FC1AZbNrv) on Frontend Mentor.

![The newsletter sign-up form on desktop, with an illustration beside it](./design/screenshot.png)

- **Live site:** [fm-newsletter-signup-app.netlify.app](https://fm-newsletter-signup-app.netlify.app/)
- **Solution:** [View on Frontend Mentor](https://www.frontendmentor.io/solutions/accessible-newsletter-sign-up-form-with-vanilla-javascript-zdGtI6pm2v)

## The challenge

Users should be able to:

- Add their email and submit the form
- See a success message with their email after successfully submitting the form
- See a validation message if the field is empty or the email address is not formatted correctly
- View the optimal layout for their device's screen size
- See hover and focus states for all interactive elements on the page

## Built with

- Semantic HTML
- CSS custom properties, Grid and Flexbox
- Mobile-first workflow
- Vanilla JavaScript, with no build step

## How it works

- Submitting checks the email with the browser's built-in `checkValidity()`, and shows an error if it is empty or badly formatted.
- The error clears as soon as the email becomes valid.
- A valid email swaps the form for a success message showing that address. Dismissing it brings back an empty form.
- Keyboard focus moves with each swap, so keyboard and screen reader users keep their place.

## Running it locally

Open `index.html` in a browser. There is nothing to install.

## Project structure

```text
├── assets/         Images and Roboto font files
├── css/styles.css  Design tokens and styles
├── design/         JPG designs and a screenshot of the finished page
├── js/script.js    Email validation and switching between the two cards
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

## What I learned

**Validation belongs to the input.** I first called `checkValidity()` on the email text and got an error. The method lives on the input element, because that's what knows the field's type and rules.

```js
return formInput.checkValidity();
```

**Order matters when moving focus.** A hidden element can't receive focus, so the success section has to be visible before I focus its heading.

```js
successSection.hidden = false;
successTitle.focus();
```

**The `input` event gives quicker feedback.** It runs on every change to the field, so the error clears as soon as the email is valid, without submitting again.

## Author

- Portfolio - [jeromehaynes.com](https://jeromehaynes.com/)
- GitHub - [@dev-rome](https://github.com/dev-rome)
- Frontend Mentor - [@dev-rome](https://www.frontendmentor.io/profile/dev-rome)
- LinkedIn - [Jerome Haynes](https://www.linkedin.com/in/jerome-haynes/)
- X - [@rome_dev](https://x.com/rome_dev)
