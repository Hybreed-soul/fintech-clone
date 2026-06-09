import serviceData from "../data/serviceData";
function ServiceCard({ service }) {
  return (
    <div className="service-card">
      <div className="service-icon">{service.icon}</div>
      <p>{service.title}</p>
    </div>
  );
}

export default ServiceCard;
