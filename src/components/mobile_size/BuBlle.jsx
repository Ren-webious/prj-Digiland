import BuBll from '../../assets/media/connect.jpg'



export default function BuBlle() {
  return (
<div id="box-widget-icon" className="fadeInUp fixed mb-48 bg-amber-300">
  <div className="widget-icon">
    <img
      src={BuBll}
      width={60}
      height={60}
      alt="widget-icon"
    />
  </div>
  <div className="unread-num"></div>
</div>

  );
}