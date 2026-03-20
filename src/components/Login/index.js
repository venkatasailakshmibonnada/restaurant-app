import React, {Component} from 'react'
import Cookies from 'js-cookie'
import './index.css'

class Login extends Component {
  state = {
    username: '',
    password: '',
    errorMsg: '',
    showError: false,
  }

  componentDidMount() {
    const token = Cookies.get('jwt_token')
    if (token !== undefined) {
      const {history} = this.props
      history.replace('/')
    }
  }

  onChangeUsername = e => this.setState({username: e.target.value})

  onChangePassword = e => this.setState({password: e.target.value})

  onSubmitSuccess = jwtToken => {
    Cookies.set('jwt_token', jwtToken, {expires: 30})
    const {history} = this.props
    history.replace('/')
  }

  onSubmitFailure = errorMsg => this.setState({showError: true, errorMsg})

  onSubmitForm = async e => {
    e.preventDefault()
    const {username, password} = this.state
    const response = await fetch('https://apis.ccbp.in/login', {
      method: 'POST',
      body: JSON.stringify({username, password}),
    })
    const data = await response.json()
    if (response.ok) {
      this.onSubmitSuccess(data.jwt_token)
    } else {
      this.onSubmitFailure(data.error_msg)
    }
  }

  render() {
    const {username, password, showError, errorMsg} = this.state
    return (
      <div className="login-container">
        <div className="login-card">
          <h1 className="login-heading">Login</h1>
          <form className="login-form" onSubmit={this.onSubmitForm}>
            <label htmlFor="username" className="login-label">
              USERNAME
            </label>
            <input
              id="username"
              type="text"
              className="login-input"
              placeholder="Username"
              value={username}
              onChange={this.onChangeUsername}
            />
            <label htmlFor="password" className="login-label">
              PASSWORD
            </label>
            <input
              id="password"
              type="password"
              className="login-input"
              placeholder="Password"
              value={password}
              onChange={this.onChangePassword}
            />
            <button type="submit" className="login-btn">
              Login
            </button>
            {showError && <p className="login-error-msg">{errorMsg}</p>}
          </form>
        </div>
      </div>
    )
  }
}

export default Login