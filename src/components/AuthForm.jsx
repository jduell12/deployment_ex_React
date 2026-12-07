import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
//RTK mutations
import { useRegisterMutation, useLoginMutation } from "../redux/api";
//styles
import "./styles/auth.css";

function Register({ setToken }) {
  const initialForm = {
    username: "",
    password: "",
    email: "",
    first_name: "",
    last_name: "",
  };
  const [form, updateForm] = useState(initialForm);
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();
  const [register] = useRegisterMutation();
  const [login] = useLoginMutation();

  const isRegister = location.pathname === "/register";

  const handleSubmit = async (event) => {
    event.preventDefault();

    const { data, error } = isRegister
      ? await register(form)
      : await login({ username: form.username, password: form.password });

    if (error) {
      setError(error.data.message || error.data);
    } else {
      setToken(data.token);
      //navigate user to different page if successful
      navigate("/");
    }
  };

  const handleChange = ({ target }) => {
    if (error) {
      setError(null);
    }

    updateForm({ ...form, [target.name]: target.value });
  };

  const { first_name, last_name, password, email, username } = form;

  return (
    <section className="padding">
      <h2>{isRegister ? "Register for" : "Login to"} Water My Plants</h2>
      {error && <p>Something went wrong! Please try again</p>}
      <form onSubmit={handleSubmit}>
        {isRegister && (
          <div className="formDiv">
            <label>
              First Name
              <input
                name="first_name"
                value={first_name}
                onChange={handleChange}
              />
            </label>
            <label>
              Last Name
              <input
                name="last_name"
                value={last_name}
                onChange={handleChange}
              />
            </label>
            <label>
              Email
              <input
                className="email"
                type="email"
                name="email"
                value={email}
                onChange={handleChange}
              />
            </label>
          </div>
        )}
        <label>
          Username
          <input name="username" value={username} onChange={handleChange} />
        </label>
        <label>
          Password
          <input
            className="password"
            type="password"
            name="password"
            value={password}
            onChange={handleChange}
          />
        </label>
        <button>{isRegister ? "Signup" : "Login"}</button>
      </form>
    </section>
  );
}

export default Register;
