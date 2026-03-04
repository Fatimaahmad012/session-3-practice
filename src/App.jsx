
/* function MainGoal(){
    return(
        <p>"My main goal: Learn React in-depth and from the ground up"</p>);
}

function App() {
  return (
    <div id="app">
      <MainGoal/>

      <h1>Time to Practice!</h1>
      <p>
        Build a <code>&lt;MainGoal&gt;</code> component and insert it below this
        text.
      </p>
    

    </div>
  );
}

export default App; */


{/* ------------------------------------------------------------------------*/}


/*
export const userData = {
  firstName: 'MAXIMILIAN', 
  lastName: 'SCHWARZMÜLLER', 
  title: 'INSTRUCTOR', 
};

export function User() {
  return (
    <div id="user" data-testid="user">
      <h2>
        {userData.firstName} {userData.lastName}
      </h2>
      <p>{userData.title}</p>
    </div>
  );
}

function App() {
  return (
    <div id="app">
      <h1>TIME TO PRACTICE</h1>
      <p>Welcome on board of this course! You got this 💪</p>
      <User />
    </div>
  );
}

export default App; */

{/* ------------------------------------------------------------------------*/}


/*
function CourseGoal({ title, description }) {
  return (
    <li>
      <h2>{title}</h2>
      <p>{description}</p>
    </li>
  );
}

function App() {
  return (
    <div id="app">
      <h1>Time to Practice</h1>
      <p>One course, many goals! 🎯</p>
      <ul>
        <CourseGoal 
          title="Learn React" 
          description="In-depth" 
        />
        <CourseGoal 
          title="Practice" 
          description="Practice working with React, components etc" 
        />
      </ul>
    </div>
  );
}

export default App; */

{/* ------------------------------------------------------------------------*/}


/*

import React from 'react';
import child from './components/child';

function App() {
  return (
    <div id="app">
      <child name="Maria Miles">
        <p>
          Maria is a professor of Computer Science at the University of Illinois.
        </p>
        <p>
          <a href="mailto:maria@example.com">Email Maria</a>
        </p>
      </child>
    </div>
  );
}

export default App; */

{/* ------------------------------------------------------------------------*/}


/* 

import React, { useState } from 'react';

function App() {
  const [user, setUser] = useState({
    email: '',
    password: '',
    loggedIn: false,
  });

  function handleLogin() {
    setUser({
      email: 'test@example.com',
      password: 'password123',
      loggedIn: true,
    });
  }

  return (
    <div id="app">
      <div className="login-card">
        <div className="login-header">
          <h1>USER<br />LOGIN</h1>
        </div>
        <div className="login-form">
          <div className="input-group">
            <label>EMAIL</label>
            <input type="email" />
          </div>
          <div className="input-group">
            <label>PASSWORD</label>
            <input type="password" />
          </div>
          <button onClick={handleLogin}>Login</button>
        </div>
      </div>
    </div>
  );
}

export default App; */

{/* ------------------------------------------------------------------------*/}

/*

import React, { useState } from 'react';

export const user = {
  name: '',
};

function App() {
  const [createdUser, setCreatedUser] = useState(user);

  function handleCreateUser(name) {
    user.name = name;
    setCreatedUser({ ...user });
  }

  return (
    <div id="app">
      <h1>User Login</h1>
      <p>
        <label>User Name</label>
        <input type="text" />
      </p>
      <p id="actions">
        <button onClick={() => handleCreateUser('Maria Miles')}>Create User</button>
      </p>
      
      {createdUser.name && <p>User "{createdUser.name}" created!</p>}
    </div>
  );
}

export default App;  */

{/* ------------------------------------------------------------------------*/}


import React from 'react';

export default function App() {
    // State to track if the alert is visible
    const [isAlertVisible, setIsAlertVisible] = React.useState(false);

    // Function to show the warning
    function deleteHandler() {
        setIsAlertVisible(true);
    }

    // Function to dismiss the warning
    function proceedHandler() {
        setIsAlertVisible(false);
    }

    return (
      <div>
        {isAlertVisible && (
          <div id="alert">
            <h2>Are you sure?</h2>
            <p>These changes can't be reverted!</p>
            <button onClick={proceedHandler}>Proceed</button>
          </div>
        )}
        <button onClick={deleteHandler}>Delete</button>
      </div>
    );
}