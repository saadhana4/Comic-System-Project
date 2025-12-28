import React from "react";
import { Switch, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import BookList from "./components/BookList";
import AddBook from "./components/AddBook";
import BookDetails from "./components/BookDetails";
import UpdateAvailability from "./components/UpdateAvailability";
import { BookProvider } from "./context/BookContext";

function App() {
  return (
    <BookProvider>
      <Navbar />
      <Switch>
        <Route exact path="/" component={BookList} />
        <Route exact path="/add" component={AddBook} />
        <Route exact path="/book/:id" component={BookDetails} />
        <Route exact path="/update/:id" component={UpdateAvailability} />
      </Switch>
    </BookProvider>
  );
}

export default App;