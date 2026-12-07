# Steps to Complete the Project

Note the Github board is already filled out with tasks for each page before
starting here.

Make sure that you are making commits regularly while developing the application.

**Table of Contents:**

- [Create New Project](#create-new-project)
- [Splash Page](#splash-page)
- [Nav Bar](#nav-bar)
- [Register Form](#register-form)
- [Login Form](#login-form)
- [Plant List Page](#plant-list-page)
- [Plant Detail Page](#plant-detail-page)
- [Delete Plant](#delete-plant)
- [Edit Plant Page](#edit-plant-page)
- [Update Nav Bar](#update-nav-bar)
- [Add Plant Page](#add-plant-page)
- [User Account Page](#user-account-page)
- [Styling](#styling)
- [Code Review](#code-review)

## Create New Project

1. Create a new React Application using vite

```bash
npm create vite@latest
```

2. Remove un-needed things from `App.jsx`
3. Start the React application and have it open in the browser while working.
4. Create a components folder

## Splash Page

5. Add a file to the components folder for our splash page
6. Create an empty function called `Splash` and export it by default at the bottom of the page.
7. Import the component into `App.jsx` and render it by placing it into the `return`
8. In the `Splash` component add a title, picture and text describing the application.

## Nav Bar

9. Since we are going to use navigation we need to import React Router into our project

```bash
npm i react-router-dom
```

10. Import `BrowserRouter` into `main.jsx` and wrap it around the App component
11. Import `Routes` and `Route` from `react-router-dom` into `App.jsx`
12. Create Routes and include route for our splash page
13. Create a component file for our Nav Bar
14. Create an empty function called `NavBar` and export it by default at the bottom of the page.
15. Import `NavLink` from `react-router-dom` into our Nav Bar componet file
16. Create our Nav bar component having 3 links:
    - Home (links to our splash page)
    - Register (no link yet)
    - Login (no link yet)
17. Import the `NavBar` component into `App.jsx` and render it before all the `Routes`

## Register Form

18. Create a component file for our Register Form
19. Create an empty function called `Register` and export it by default at the bottom of the page.
20. Import our register component into `App.jsx`
21. Add a new route in `App.jsx` for our register component
22. Update our link within our NavBar component to navigate to that route when a user clicks on the link
23. Import `useState` and set up our local state for the form
24. Create the controlled form for a user to be able to register
25. Create a `handleSubmit` function to call when a user hits `submit`
26. Since we will call the API we need to install react-redux and RTK toolkit

```bash
npm i @reduxjs/toolkit react-redux
```

27. We need to create a folder for our redux files
28. Inside the new redux folder we need to create a `store.js`, and `api.js` file
29. In our `api.js` file we will create our API using redux toolkit query so that we can send a register request to our API. Making sure to export the API as well as the mutation
    - [API docs](https://documenter.getpostman.com/view/24856779/2s9Yyzdxsv)
30. Import the API into our `store.js` file and create our store connecting it our API
31. In the `main.js` import the store and provide it to our application
32. Import our register mutation into the `Register` component and call that in the `submitHandle` function.
33. Once we know that it's working we'll create a local state in `App.jsx` to hold our token value and have a function to update that token value.
34. Pass the `setToken` function as a prop to the `Register` component.
35. Get the `setToken` from props and update the token's value on successful registration
36. Import `useNavigate` from `react-router-dom` and navigate the user to the home page after updating the token's value

## Login Form

35. Since a lot of our Register form can be re-used within our login form we can use one component for both our register and login forms
36. Rename the Registor component to AuthForm and change the import within `App.jsx`
37. Create a new route within `App.jsx` for the `/login` path passing the AuthForm as the component and the `setToken` as the props.
38. Update the NavBar to link to the new login route
39. In our AuthForm we can use `useLocation` from `react-router-dom` to determine if we are on the `/login` or `/register` path
40. Add a new endpoint to our RTK api to allow us to be able to log in a user and import that mutation into the AuthForm
41. Update our title, form and handleSubmit function depending on if we are on the register route or login route

## Plant List Page

41. Create a component file for our Plant List Page
42. Create an empty function called `PlantList` and export it by default at the bottom of the page.
43. Add the `plantList` component to a route to show a user who has logged in, making sure to pass the token to the component
44. Add an endpoint to our RTK api in order to fetch a user's plants
45. Import the plant query into our Plant list component and call the query
46. Map over the array of data and return a plant card showing the plant image (if it has one), the plant's name or species and the water frequency
47. Create a new component PlantCard to pass the plant information to so we can call it within PlantList

## Plant Detail Page

48. Create a component file for our Plant Detail Page
49. Create an empty function called `PlantDetail` and export it by default at the bottom of the page.
50. Add the plantDetail component to a route, making sure to pass the token to the component
51. Wrap the cards in our `PlantList` component inside a Navlink that will navigate to this new route
52. In our `api.js` file inside our `redux` folder add an endpoint to get a plant by the plant's id
53. In our `PlantDetail` component import `useParams` from `react-router-dom` so we can grab the id from the url
54. Import the new query we created in our `api.js` file
55. Get the plant id from the url and use that to call the `getPlantByIdQuery`
56. Update the component to show the appropiate information when successful, when it's loading and if there's an error
57. Add two buttons to the bottom of the component, one to edit the plant and one to delete the plant

## Delete Plant

58. Add an endpoint to our `api.js` file in order to delete a plant
59. Import that mutation into the `PlantDetail` component.
60. Call that endpoint when the user clicks the delete button and navigate the user to their home page

## Edit Plant Page

61. Create a component file for our Edit Plant Page
62. Create an empty function called `EditPlant` and export it by default at the bottom of the page.
63. Since we are showing the EditPlant component when a user clicks inside the PlantDetail component we don't need a specific route for this. Instead we can create a local state which will show the EditPlant component only if the user has clicked the edit button
64. Create a local state to know when a user has clicked the edit button
65. Update that local state to true when the user clicks the edit button
66. Import the Edit Plant component into the PlantDetail component and show the component when that local state is true
67. Add an endpoint to our `api.js` file in order to edit a plant
68. Import that mutation into the `EditPlant` component.
69. Call that endpoint when the user submits the form and close the edit plant form
70. Create a local state for the form and create the form for the user to see

## Update Nav bar

62. Since we have a few routes / pages showing to a logged in user we should update our Nav Bar to show different tabs based on if the user is logged in or not.
63. Pass the `token` and `setToken` as props from `App.jsx` to our `NavBar` component
64. Get the token from props within our `NavBar` component and show the `Register` and `Login` links when a user does not have a token otherwise show a `Logout`
65. When a user clicks the `Logout` then set the token as `null` and navigate to the home page

## Add Plant Page

66. Since the `EditPlant` form will be very similar to our `AddPlant` form we can re-use the form we already made (similar to how the Register and Login form)
67. Rename the `EditPlant` component to `PlantForm` making sure to change any import statements in `App.js`
68. Add the `PlantForm` component to a route, making sure to pass the token to the component
69. Update our `NavBar` to show the Add Plant as a link for a logged in user.
70. Add an endpoint to our `api.js` file in order to add a plant
71. Import that mutation into the `AddPlant` component.
72. Call that endpoint when the user submits the form for a new plant and navigate the user to the home page

## User Account Page

73. Create a component file for our User Account Page
74. Create an empty function called `Account` and export it by default at the bottom of the page.
75. Add the Account component to a route, making sure to pass the token to the component
76. Update our `NavBar` to show the Account as a link for a logged in user
77. Add an endpoint to our `api.js` file in order to get a user's information
78. Import that query into the `Account` component.
79. Call that endpoint when rendering the component and show the required data to the user

## Styling

Now that our application is completely functional, we can style each component.

You can either add all styles in App.css, create different style files for each component or import React styling libraries to use.

For this solution I created individual style files for each component and have them inside a `/src/components/styles` folder

## Code Review

Now that everything is functional and styled you can look through your code and:

- remove any `console.logs` that aren't needed
- consolidate code
- create a slice of state if you notice you are passing props to more than one component
  - ex. App --> Plant list --> Plant Edit Plant
