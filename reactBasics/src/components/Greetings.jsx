import React from 'react';
import PropTypes from 'prop-types';

// Functional Component
// function Greetings({name}) {
//     return(
//         <div>Greetings {name} </div>
//     )
// }

// Using props  object  to access the props                                 

function Greetings(props) {
    // Determine what to display based on type
    const getTypeDisplay = () => {
        if (props.type === "person") {
            return "This is a student";
        }
        return `Type: ${props.type}`;
    };

    return(
        <>
           <div>Greetings</div>
           <p>This is the greetings component.</p>
           <p>Welcome {props.name}</p>
           <p>{getTypeDisplay()}</p>
        </>
    )
}
Greetings.propTypes = {}

export default Greetings


