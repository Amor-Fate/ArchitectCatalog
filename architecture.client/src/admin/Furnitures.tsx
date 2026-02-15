import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Input, Button } from "@mantine/core";
import "@mantine/core/styles.css";
import { toast, ToastContainer, Flip } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./admin.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faXmark, faPlus } from "@fortawesome/free-solid-svg-icons";
import { API_BASE_URL } from "../config/apiConfig";
import { Furniture } from "../types/interfaces";

export default function Furnitures() {
  const [furnitures, setFurnitures] = useState<Furniture[]>();
  const navigate = useNavigate();

  const addNewFurniture = function () {
    const nextViewOrder =
      (furnitures?.reduce((max, f) => Math.max(max, f.viewOrder ?? 0), 0) ??
        0) + 1;

    setFurnitures([
      ...(furnitures || []),
      { id: 0, content: "", viewOrder: nextViewOrder },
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
    populateFurnitures();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await fetch(`${API_BASE_URL}/misc/furnitures/save`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + localStorage.getItem("login-info-token"),
        },
        body: JSON.stringify(furnitures),
      });
      if (response.ok) {
        populateFurnitures();
        toast.success("Furnitures saved successfully!");
      } else {
        if (response.status === 401) {
          navigate("/");
        }
        toast.error("Failed to save furnitures!");
      }
    } catch (error) {
      console.error("Error saving furnitures:", error);
      toast.error("Error saving furnitures!");
    }
  };

  const handleInputChange = (
    currentIndex: number,
    field: keyof Furniture,
    value: string | number,
  ) => {
    const updatedFurnitures = furnitures?.map((item, index) =>
      index === currentIndex ? { ...item, [field]: value } : item,
    );
    setFurnitures(updatedFurnitures);
  };

  return (
    <div className="centered-limited-div furnitures-editor">
      <div style={{ marginBottom: "12px" }}>
        <div
          style={{
            padding: "10px 12px",
            border: "1px solid #2f2f2f",
            borderRadius: 8,
            background: "#1a1b1e",
            color: "#c1c2c5",
            fontSize: 14,
            lineHeight: 1.4,
          }}
        >
          <strong style={{ color: "#ffffff" }}>Disclaimer:</strong> If the
          content begins with <code>http</code> or <code>https</code>, it will
          be treated as an image URL otherwise it will be considered plain text.
        </div>
      </div>
      <button
        type="submit"
        className="btn-save"
        style={{ marginRight: "5px" }}
        onClick={handleSubmit}
      >
        Save
      </button>
      <br />
      {(furnitures || []).map((furniture, currentIndex) => (
        <div className="form-group" key={currentIndex}>
          <div className="socialEntryLabelDiv">
            <label>Furniture Entry</label>
            <button
              className="removeSocialElement"
              onClick={() => {
                const updatedFurnitures = furnitures?.filter((_, index) => {
                  return index != currentIndex;
                });
                setFurnitures(updatedFurnitures);
              }}
            >
              <FontAwesomeIcon icon={faXmark} />
            </button>
          </div>
          <div
            className="form-row"
            style={{ display: "flex", alignItems: "center", gap: "24px" }}
          >
            <div
              style={{
                flex: 3,
                display: "flex",
                alignItems: "center",
                gap: "12px",
              }}
            >
              <label
                className="mantine-InputWrapper-label"
                style={{ width: "140px", flexShrink: 0 }}
              >
                Content
              </label>
              <div style={{ flex: 1 }}>
                <Input
                  value={furniture.content}
                  onChange={(event) =>
                    handleInputChange(
                      currentIndex,
                      "content",
                      event.currentTarget.value,
                    )
                  }
                  placeholder="Enter furniture content"
                  style={{ width: "100%" }}
                />
              </div>
            </div>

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
                  name="view_order"
                  value={furniture.viewOrder}
                  onChange={(event) =>
                    handleInputChange(
                      currentIndex,
                      "viewOrder",
                      parseInt(event.currentTarget.value, 10) || 0,
                    )
                  }
                  placeholder="Enter view order"
                  style={{ width: "100%" }}
                  classNames={{ input: "text-align-center" }}
                />
              </div>
            </div>
          </div>
        </div>
      ))}
      <div style={{ display: "flex", justifyContent: "center" }}>
        <Button className="addSocialElement" onClick={addNewFurniture}>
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

  async function populateFurnitures() {
    try {
      const response = await fetch(`${API_BASE_URL}/misc/furnitures/list`, {
        method: "GET",
      });
      if (response.ok) {
        const data = await response.json();
        setFurnitures(data);
      } else {
        if (response.status === 401) {
          navigate("/");
        }
        toast.error("Failed to load furnitures!");
      }
    } catch (error) {
      console.error("Error loading furnitures:", error);
      toast.error("Error loading furnitures!");
    }
  }
}
