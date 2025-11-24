import { Link } from "react-router-dom";

 
const SignInForm = () => {
  return (
    <div className="section zubuz-extra-section">
      <div className="container">
        <div className="zubuz-section-title center">
          <h2>Tekrar Hoşgeldiniz</h2>
        </div>
        <div className="zubuz-account-wrap">
          <form onSubmit={e => e.preventDefault()}>
            <div className="zubuz-account-field">
              <label>E-posta Adresiniz</label>
              <input type="email" placeholder="ornek@sirket.com" />
            </div>
            <div className="zubuz-account-field">
              <label>Şifreniz</label>
              <input type="password" placeholder="Şifrenizi giriniz" />
            </div>
            <div className="zubuz-account-checkbox-wrap">
              <div className="zubuz-account-checkbox">
                <input type="checkbox" id="check" />
                <label htmlFor="check">Beni Hatırla</label>
              </div>
              <Link className="forgot-password" to="/reset-password">
                Şifremi Unuttum?
              </Link>
            </div>
            <button id="zubuz-account-btn" type="submit">
              <span>Giriş Yap</span>
            </button>
            <div className="zubuz-or">
              <p>veya</p>
            </div>
            <Link to="#" className="zubuz-connect-login">
              <img src="/assets/images/icon/google.svg" alt="" />
              Google ile Giriş Yap
            </Link>
            <Link to="#" className="zubuz-connect-login">
              <img src="/assets/images/icon/facebook.svg" alt="" />
              Facebook ile Giriş Yap
            </Link>

            <div className="zubuz-account-bottom">
              <p>
                Henüz üye değil misiniz? <Link to="/sign-up">Buradan kayıt olun</Link>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SignInForm;
