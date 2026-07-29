import { useDispatch, useSelector } from 'react-redux'
import { loginSuccess, logout } from '../features/authSlice'

const Login = () => {
  const dispatch = useDispatch()
  const auth = useSelector((state) => state.auth)

  const handleLogin = () => {
    const res = {
      data: {
        success: true,
        data: {
          user: {
            name: 'Erbol',
            email: 'erbol@gmail.com',
          },
          accessToken: 'SAVED_ACCESS_TOKEN',
          refreshToken: 'SAVED_REFRESH_TOKEN',
        },
      },
    }

    const { user, accessToken, refreshToken } = res.data.data
    dispatch(loginSuccess({ user, accessToken, refreshToken }))
  }

  return (
    <main className="app-root">
      <section className="login-card">
        <h1>Redux Persist Auth</h1>
        {auth.isAuthenticated ? (
          <>
            <p>
              Logged in as <strong>{auth.user?.name}</strong>
            </p>
            <p>Email: {auth.user?.email}</p>
            <button type="button" onClick={() => dispatch(logout())}>
              Logout
            </button>
          </>
        ) : (
          <button type="button" onClick={handleLogin}>
            Login
          </button>
        )}
        <div className="status">
          <p>
            <strong>Persisted:</strong> {auth.isAuthenticated ? 'yes' : 'no'}
          </p>
          <p>
            <strong>Access token:</strong> {auth.accessToken ? 'saved' : 'missing'}
          </p>
        </div>
      </section>
    </main>
  )
}

export default Login
