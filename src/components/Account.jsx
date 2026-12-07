//api query
import { useGetUserQuery } from "../redux/api";
//styles
import "./styles/account.css";

function Account({ token }) {
  const { data = {}, error, isLoading } = useGetUserQuery(token);

  if (isLoading) {
    return <p>Loading...</p>;
  }

  if (error) {
    return <h3>Something went wrong!</h3>;
  }

  if (data?.user) {
    const { username, email, first_name, last_name } = data.user;

    return (
      <section className="padding account">
        <h2>Profile Settings</h2>
        <div>
          <p>
            {/* using spans so we can capitalize with CSS */}
            Name: <span>{`${first_name}`}</span>
            <span>{` ${last_name}`}</span>
          </p>
          <p>Username: {username}</p>
          <p>Email: {email}</p>
        </div>
      </section>
    );
  }

  return (
    <section>
      <h3>Not found!</h3>
    </section>
  );
}

export default Account;
