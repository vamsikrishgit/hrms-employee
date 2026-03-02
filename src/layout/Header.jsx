import { useDispatch, useSelector } from "react-redux";
import { logout } from "../features/authSlice";

function Header() {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);

  return (
    <div className="bg-white shadow-md p-4 flex justify-between items-center">
      <h1 className="text-lg font-semibold">
        Welcome {user?.role?.toUpperCase()}
      </h1>

      <button
        onClick={() => dispatch(logout())}
        className="bg-red-500 text-white px-4 py-1 rounded"
      >
        Logout
      </button>
    </div>
  );
}

export default Header;