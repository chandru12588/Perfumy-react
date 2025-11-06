import one from '../assets/images/one.jpg'
import two from '../assets/images/two.jpg'
import three from '../assets/images/three.jpg'




function Products() {
  return (
    <div class="products">
      <div class="box">
        <img src={one}alt='one'></img>
        <p>Perfume bottle with reflection on gray background (original flask inspired by several forms)</p>
      </div>
      <div class="box">
        <img src={two}alt='two'></img>
        <p>Perfume bottle with reflection on gray background (original flask inspired by several forms)</p>
      </div>
      <div class="box">
        <img src={three}alt='three'></img>
        <p>Perfume bottle with reflection on gray background (original flask inspired by several forms)</p>
      </div>



    </div>
  )
}
export default Products