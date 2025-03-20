import React from "react";
import styles from "../../styles/Events/Event.css"; // Import CSS module
//import Header from "../../components/layout/Header"; // Corrected import path and capitalization

const Event = () => {
  return (
    <div
      class="pagecontent"

    >
      <div class="eventName"

      >
        <h1>Event Name</h1>
      </div>

      <div
        className="transparent-box"
     
      >
        <div
          className="event-info"
         
        >
          <span className="heading">Date:</span> <br />
          <span className="heading">Location:</span>  <br />
          <span className="heading">TIme:</span>  <br />
        </div>


        <div className="posterimage">
          {/* <img src="" /> */}
        </div>





        <div className="details">
          <h2>Details:</h2>
          {/* <img src="" /> */}
        </div>
        <div className="activities">
          <h2>Activities:</h2>
          {/* <img src="" /> */}
        </div>



        <div className="image-container">
          {/* <img src=""/> */}
        </div>



        <div className="image-container">
          {/* <img src="" /> */}
        </div>





        <div className="image-container">
          {/* <img src="" /> */}

        </div>
      </div>




    </div>
  );
};

export default Event;