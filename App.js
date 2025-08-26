// ! how to create the below Structure in React

/**
 * <div id = "parent">
 *   <div id="child">
 *    <h1>I'm an h1 tag</h1>
 *    <h2>I'm an h2 tag</h2>
 *   </div>
 * <div id="child2">
 *    <h1>I'm an h1 tag</h1>
 *    <h2>I'm an h2 tag</h2>
 *   </div>
 * </div>
 *
 * ReactElement(Object) => HTML(Browser Understands)
 */

const parent = React.createElement(
  "div",
  { id: "parent" },
  // React.createElement("div", { id: "child" }, [
  //   React.createElement("h1", {}, "I'm the H1 tag"),
  //   React.createElement("h1", {}, "I'm the H2 tag"),
  // ])

  //! Nested Childs
  [
    React.createElement("div", { id: "child" }, [
      React.createElement("h1", {}, "I'm the H1 tag"),
      React.createElement("h1", {}, "I'm the H2 tag"),
    ]),
    React.createElement("div", { id: "child" }, [
      React.createElement("h1", {}, "I'm the H1 tag"),
      React.createElement("h1", {}, "I'm the H2 tag"),
    ]),
  ]
);

//! JSX helps us to resolve this above nested issue which makes code typical

console.log(parent);

// const heading = React.createElement(
//   "h1",
//   {
//     id: "heading",
//     xyz: "abc",
//   },
//   "Hello from React"
// );
// console.log(heading); //this will return an Object

// const root = ReactDOM.createRoot(document.getElementById("root"));
const root = ReactDOM.createRoot(document.getElementById("header"));
root.render(parent);
