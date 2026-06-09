import ServiceCard from "./ServiceCard";
import serviceData from "../data/serviceData";

function ServiceActions() {
  return (
    <section className="service-actions">
      <div className="services-grid">
        {serviceData.map((service) => (
          <ServiceCard key={service.id} service={service} />
        ))}
      </div>
    </section>
  );
}
export default ServiceActions;
