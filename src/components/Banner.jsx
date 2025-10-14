import bannerImg from '../assets/banner.png'
import '../styles/components/_banner.scss';

function Banner() {
  return (
    <div className="page-container">
    <section className="banner">
      <img src={bannerImg} alt="Bannière Kasa" className="banner__image" />
      <h1 className="banner__title">Chez vous,
      partout et ailleurs</h1>
    </section>
    </div>
  )
}

export default Banner
