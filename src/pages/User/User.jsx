import { useParams } from 'react-router-dom';

function User() {
  const { userId } = useParams();

  return (
    <div>
      <h1>User ID is: {userId}</h1>
    </div>
  );
}

export default User;

