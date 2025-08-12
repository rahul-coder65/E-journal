import React from "react";
import { useState, useEffect } from "react";
import { NavLink as ReactLink } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import { toast } from "react-toastify";
import {
  Collapse,
  Navbar,
  NavbarToggler,
  NavbarBrand,
  Nav,
  UncontrolledDropdown,
  DropdownToggle,
  DropdownMenu,
  DropdownItem,
  NavLink,
  NavItem,
  NavbarText,
} from "reactstrap";
import { doLogout, getCurrentUserDetails, isLoggedIn } from "../auth";
import { useNavigate } from "react-router-dom";

const CustomNavbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const [login, setLogin] = useState(false);

  const [user, setUser] = useState(undefined);

  const navigate = useNavigate();

  useEffect(() => {
    setLogin(isLoggedIn());
    setUser(getCurrentUserDetails());
  }, [login]);

  const logout = () => {
    doLogout(() => {
      setLogin(false);
      toast.info("logged out successfully", {
        position: toast.POSITION.BOTTOM_CENTER,
      });
      navigate("/login");
    });
  };

  const toggle = () => setIsOpen(!isOpen);

  return (
    <div>
      <Navbar color="black" dark fixed="" expand="md">
        <NavbarBrand tag={ReactLink} to="/">
          {/* sush-Journal */}
          sush-Journal
        </NavbarBrand>
        <NavbarToggler onClick={() => setIsOpen(!isOpen)} />
        <Collapse isOpen={isOpen} navbar>
          <Nav className="me-auto" navbar>
            <NavItem>
              <NavLink tag={ReactLink} to="/">
                Home
              </NavLink>
            </NavItem>

            <NavItem>
              <NavLink tag={ReactLink} to="/about">
                About Us
              </NavLink>
            </NavItem>

            {/* <NavItem>
              <NavLink tag={ReactLink} to="/contact">
                Contact Us
              </NavLink>
            </NavItem> */}

            {/* <UncontrolledDropdown inNavbar nav>
              <DropdownToggle caret nav>
                Advanced
              </DropdownToggle>
              <DropdownMenu end> */}
            {/* <DropdownItem tag={ReactLink} to="/contact">
                  Contact Us
                </DropdownItem> */}
            {/* <DropdownItem>Linkedin</DropdownItem>
                <DropdownItem divider />
                <DropdownItem>Instagram</DropdownItem>
              </DropdownMenu>
            </UncontrolledDropdown> */}
          </Nav>

          <Nav navbar>
            {login && (
              <>
                <NavItem>
                  <NavLink tag={ReactLink} to="/user/dashboard">
                    New Post
                  </NavLink>
                </NavItem>

                <NavItem>
                  <NavLink tag={ReactLink} to="/user/profile">
                    Profile
                  </NavLink>
                </NavItem>

                <NavItem>
                  <NavLink onClick={logout}>Logout</NavLink>
                </NavItem>
              </>
            )}

            {!login && (
              <>
                <NavItem>
                  <NavLink tag={ReactLink} to="/signup">
                    Signup
                  </NavLink>
                </NavItem>
                <NavItem>
                  <NavLink tag={ReactLink} to="/login">
                    Login
                  </NavLink>
                </NavItem>
              </>
            )}
          </Nav>

          {/* <NavbarText>Careers</NavbarText> */}
        </Collapse>
      </Navbar>
    </div>
  );
};

export default CustomNavbar;
