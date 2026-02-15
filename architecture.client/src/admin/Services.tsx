import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Input, Button, Textarea } from "@mantine/core";
import "@mantine/core/styles.css";
import { toast, ToastContainer, Flip } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./admin.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faXmark, faPlus } from "@fortawesome/free-solid-svg-icons";
import { API_BASE_URL } from "../config/apiConfig";
import { Services } from "../types/interfaces";

export default function Service() {
  const [service, setService] = useState<Services[]>();
  const navigate = useNavigate();

  const addNewService = function () {
    setService([
      ...(service || []),
      { id: 0, name: "", photoUrl: "", description: "", viewOrder: 0 },
    ]);
  };

  useEffect(() => {
    if (
      new Date(
        localStorage.getItem("login-info-expires") || "2000-01-01T00:00:00Z",
      ) < new Date()
    ) {
      navigate("/");
    }
    populateService();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await fetch(`${API_BASE_URL}/misc/services/save`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + localStorage.getItem("login-info-token"),
        },
        body: JSON.stringify(service),
      });
      if (response.ok) {
        populateService();
        toast.success("Services saved successfully!");
      } else {
        if (response.status === 401) {
          navigate("/");
        }
        toast.error("Failed to save services!");
      }
    } catch (error) {
      console.error("Error saving services:", error);
      toast.error("Error saving services!");
    }
  };

  const handleInputChange = (
    currentIndex: number,
    field: keyof Services,
    value: string | number,
  ) => {
    const updatedServices = service?.map((item, index) =>
      index === currentIndex ? { ...item, [field]: value } : item,
    );
    setService(updatedServices);
  };

  return (
    <div className="centered-limited-div partners-editor">
      <button
        type="submit"
        className="btn-save"
        style={{ marginRight: "5px" }}
        onClick={handleSubmit}
      >
        Save
      </button>
      <br />
      {(service || []).map((services, currentIndex) => (
        <div className="form-group" key={currentIndex}>
          <div className="socialEntryLabelDiv">
            <label>Services Entry</label>
            <button
              className="removeSocialElement"
              onClick={() => {
                const updatedServices = service?.filter((_, index) => {
                  return index != currentIndex;
                });
                setService(updatedServices);
              }}
            >
              <FontAwesomeIcon icon={faXmark} />
            </button>
          </div>

          <div
            className="form-row"
            style={{ display: "flex", alignItems: "center", gap: "12px" }}
          >
            <label
              className="mantine-InputWrapper-label"
              style={{ width: "140px", flexShrink: 0 }}
            >
              Name
            </label>
            <div style={{ flex: 1 }}>
              <Input
                value={services.name}
                onChange={(event) =>
                  handleInputChange(
                    currentIndex,
                    "name",
                    event.currentTarget.value,
                  )
                }
                placeholder="Enter service name"
                style={{ width: "100%" }}
              />
            </div>
          </div>

          <div
            className="form-row"
            style={{ display: "flex", alignItems: "center", gap: "12px" }}
          >
            <label
              className="mantine-InputWrapper-label"
              style={{ width: "140px", flexShrink: 0, alignSelf: "flex-start" }}
            >
              Description
            </label>
            <div style={{ flex: 1 }}>
              <Textarea
                value={services.description}
                onChange={(event) =>
                  handleInputChange(
                    currentIndex,
                    "description",
                    event.currentTarget.value,
                  )
                }
                placeholder="Enter description"
                style={{ width: "100%" }}
                rows={4}
              />
            </div>
          </div>
          <div
            className="form-row"
            style={{ display: "flex", alignItems: "center", gap: "24px" }}
          >
            <div
              style={{
                flex: 1,
                display: "flex",
                alignItems: "center",
                gap: "12px",
              }}
            >
              <label
                className="mantine-InputWrapper-label"
                style={{ width: "140px", flexShrink: 0 }}
              >
                Photo URL
              </label>
              <div style={{ flex: 1 }}>
                <Input
                  value={services.photoUrl}
                  onChange={(event) =>
                    handleInputChange(
                      currentIndex,
                      "photoUrl",
                      event.currentTarget.value,
                    )
                  }
                  placeholder="Enter photo URL"
                  style={{ width: "100%" }}
                />
              </div>
            </div>
          </div>

          <div
            className="form-row"
            style={{ display: "flex", alignItems: "center", gap: "24px" }}
          >
            <div
              style={{
                flex: 1,
                display: "flex",
                alignItems: "center",
                gap: "12px",
              }}
            >
              <label
                className="mantine-InputWrapper-label"
                style={{ width: "140px", flexShrink: 0 }}
              >
                View Order
              </label>
              <div style={{ flex: 1 }}>
                <Input
                  type="number"
                  value={services.viewOrder}
                  onChange={(event) =>
                    handleInputChange(
                      currentIndex,
                      "viewOrder",
                      parseInt(event.currentTarget.value) || 0,
                    )
                  }
                  placeholder="Enter view order"
                  style={{ width: "100%" }}
                />
              </div>
            </div>
          </div>
        </div>
      ))}
      <div style={{ display: "flex", justifyContent: "center" }}>
        <Button className="addSocialElement" onClick={addNewService}>
          <FontAwesomeIcon icon={faPlus} />
        </Button>
        <br />
      </div>

      <button
        type="submit"
        className="btn-save"
        style={{ marginBottom: "20px" }}
        onClick={handleSubmit}
      >
        Save
      </button>

      <ToastContainer
        aria-label=""
        position="bottom-center"
        autoClose={2000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"
        transition={Flip}
      />
    </div>
  );

  async function populateService() {
    try {
      const response = await fetch(`${API_BASE_URL}/misc/services/list`, {
        method: "GET",
      });
      if (response.ok) {
        const data = await response.json();
        setService(data);
      } else {
        if (response.status === 401) {
          navigate("/");
        }
        toast.error("Failed to load services!");
      }
    } catch (error) {
      console.error("Error loading services:", error);
      toast.error("Error loading services!");
    }
  }
}
