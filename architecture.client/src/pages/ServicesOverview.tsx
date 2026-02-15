import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { API_BASE_URL } from "../config/apiConfig";
import { Services } from "../types/interfaces";
import ServicesCard from "../components/ServicesCard";
import ServicesrModal from "../components/ServicesModal";
import "./ServicesOverview.css";

export default function ServicesOverview() {
  const [services, setServices] = useState<Services[]>([]);
  const [selectedService, setSelectedService] = useState<Services | null>(null);
  const [modalOpened, setModalOpened] = useState(false);
  const { serviceId } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/misc/services/list`, {
          method: "GET",
          headers: { "Content-Type": "application/json" },
        });
        if (response.ok) {
          const data = await response.json();
          const sortedData = data.sort(
            (a: Services, b: Services) => a.viewOrder - b.viewOrder,
          );
          setServices(sortedData);
        }
      } catch (error) {
        console.error("Error fetching services:", error);
      }
    };

    fetchServices();
  }, []);

  useEffect(() => {
    if (serviceId && services.length > 0) {
      const partner = services.find((p) => p.id === parseInt(serviceId));
      if (partner) {
        setSelectedService(partner);
        setModalOpened(true);
      }
    }
  }, [serviceId, services]);

  const handleCardClick = (service: Services) => {
    navigate(`/services/${service.id}`);
  };

  const closeModal = () => {
    setModalOpened(false);
    setSelectedService(null);
    navigate("/services");
  };

  return (
    <div className="service-overview">
      <div className="service-header">
        <h1>Услуги</h1>
        <p>
          Ние предлагаме пълноценни услуги за проектиране и реализация на вашите
          идеи. От предпроектни проучвания и архитектурни планове до интериорен
          дизайн и авторски надзор. Създаваме функционални и естетически
          пространства, които отговарят на най-високи стандарти.
        </p>
      </div>
      <div className="service-grid">
        {ServicesCard &&
          services.map((services) => (
            <ServicesCard
              key={services.id}
              service={services}
              onClick={() => handleCardClick(services)}
            />
          ))}
      </div>
      {selectedService && (
        <ServicesrModal
          opened={modalOpened}
          onClose={closeModal}
          service={selectedService}
        />
      )}
    </div>
  );
}
