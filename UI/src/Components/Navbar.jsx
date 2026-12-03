import React from 'react';
import Nav from 'react-bootstrap/Nav';
import { NavLink } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';

function JustifiedExample() {
  return (
    <div>
      <style>
        {`
          /* Reset some basic styles */
          * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
          }

          body {
            margin: 0;
          }

          .custom-navbar {
            width: 100vw; /* Full viewport width */
            background-color: #f8f9fa; /* Background color */
            border-bottom: 2px solid #343a40; /* Border */
            position: fixed; /* Fixed position to stay at the top */
            top: 0;
            left: 0;
            z-index: 1000; /* Ensure it stays on top */
          }

          .custom-navbar .nav-link {
            color: #343a40 !important; /* Link color */
            font-weight: bold; /* Text bold */
            padding: 10px;
          }

          .custom-navbar .nav-link.active {
            background-color: #e9ecef; /* Active link background */
            color: #007bff !important; /* Active link color */
          }

          .navbar-container {
            display: flex;
            align-items: center;
            justify-content: space-between;
            max-width: 100%; /* Full width */
            margin: 0 auto; /* Center */
            padding: 10px 20px; /* Padding */
          }
          
          .content {
            padding-top: 60px; /* Space for the fixed navbar */
          }
        `}
      </style>
      <div className="custom-navbar">
        <div className="navbar-container">
          
          <Nav className="custom-navbar" justify variant="tabs" defaultActiveKey="/">
          <h1 style={{ fontFamily: 'Nunito, sans-serif',paddingLeft:'20px',paddingRight:'15px',paddingTop:'10px' }}>
            AssetTracker.io
          </h1>
            <Nav.Item style={{ fontSize: '15pt', fontFamily: 'Nunito, sans-serif',paddingTop:'10px' }}>
              <Nav.Link as={NavLink} to="/" eventKey="/">
                Home
              </Nav.Link>
            </Nav.Item>
            <Nav.Item style={{ fontSize: '15pt', fontFamily: 'Nunito, sans-serif',paddingTop:'10px' }}>
              <Nav.Link as={NavLink} to="/dashboard" eventKey="/dashboard">
                Sell
              </Nav.Link>
            </Nav.Item>
            <Nav.Item style={{ fontSize: '15pt', fontFamily: 'Nunito, sans-serif', paddingTop:'10px'}}>
              <Nav.Link as={NavLink} to="/transactions" eventKey="/transactions">
                Transactions
              </Nav.Link>
            </Nav.Item>
            <Nav.Item style={{ fontSize: '15pt', fontFamily: 'Nunito, sans-serif',paddingTop:'10px' }}>
              <Nav.Link as={NavLink} to="/estimates" eventKey="/estimates">
                Estimates
              </Nav.Link>
            </Nav.Item>
            <Nav.Item style={{ fontSize: '15pt', fontFamily: 'Nunito, sans-serif',paddingTop:'10px',paddingRight:'15px' }}>
              <Nav.Link as={NavLink} to="/chart" eventKey="/chart">
                Trends
              </Nav.Link>
            </Nav.Item>
          </Nav>
        </div>
      </div>
      {/* Content placeholder to ensure spacing */}
      <div className="content">
        {/* Your page content goes here */}
      </div>
    </div>
  );
}

export default JustifiedExample;
