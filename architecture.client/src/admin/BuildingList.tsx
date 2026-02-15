import "./Table.css";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEdit, faTrash, faPlus } from "@fortawesome/free-solid-svg-icons";
import { confirmAlert } from 'react-confirm-alert';
import 'react-confirm-alert/src/react-confirm-alert.css';
import { toast, ToastContainer, Flip } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './admin.css';
import { API_BASE_URL } from '../config/apiConfig';
// interface PagedResult {
//     pageData: {
//         pageNumber: number,
//         pageSize: number,
//         totalItems: number,
//         totalPages: number
//     },
//     items: BuildingListItem[]
// }
interface BuildingListItem {

    id: number,
    name: string,
    icon: string,
    year: number,
    status: string,
    viewOrder: number,
    isActive: boolean

}

export default function BuildingList() {
    const [buildings, setBuildings] = useState<BuildingListItem[]>();
    const navigate = useNavigate();

    useEffect(() => {
        if (new Date(localStorage.getItem('login-info-expires') || '2000-01-01T00:00:00Z') < new Date()) {
            navigate("/");
        }
        populateBuildings();
    }, []);

    const handleAddClick = () => {

        navigate('/admin/building/0');

    }

    const handleEditClick = (id: number) => {
        navigate(`/admin/building/${id}`);
    }

    const handleDeleteBuilding = function (id: number) {
        confirmAlert({
            title: 'Confirm Delete',
            message: `Are you sure you want to delete this building?`,
            buttons: [
                {
                    label: 'Yes',
                    onClick: () => deleteBuilding(id)
                },
                {
                    label: 'No',
                    onClick: () => { }
                }
            ]
        });
    }

    const deleteBuilding = async (id: number) => {
        try {
            const response = await fetch(`${API_BASE_URL}/buildings/${id}`, {
                method: 'DELETE',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': 'Bearer ' + localStorage.getItem('login-info-token')

                }
            });
            if (response.ok) {
                populateBuildings(); // Refresh the list
                toast.success('Building deleted successfully!');

            } else {
                if (response.status === 401) {
                    navigate("/");
                }
                toast.error('Failed to delete building!');
            }
        } catch (error) {
            console.error('Error deleting building:', error);
            toast.error('Error deleting building!');
        }
    }

    return (
        <div className="centered-limited-div">
            <div>
                <h2>BUILDING LIST</h2>
                <hr></hr>

            </div>

            <div>

                <table className="admin-table">
                    <thead>
                        <tr><th colSpan={7} className="txt-right"><button className="p-1 mx-3 btn-success" onClick={handleAddClick}><FontAwesomeIcon icon={faPlus} /></button></th></tr>
                        <tr className="admin-table-header">
                            <th className="txt-left">Name</th>
                            <th>Year</th>
                            <th className="txt-left">Status</th>
                            <th>Is Active</th>
                            <th className="admin-column-action" style={{ width: "100px" }}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {buildings == undefined || buildings?.length == 0 ? <tr><td className="txt-center" colSpan={6}>No Data</td></tr> :
                            buildings.map(x =>
                                <tr key={x.id.toString()}>
                                    <td className="txt-left">
                                        {x.name}
                                    </td>
                                    <td>{x.year}</td>
                                    <td className="txt-left">{x.status}</td>
                                    <td style={{ textAlign: "center" }}>{x.isActive ? "yes" : "no"}</td>
                                    <td style={{ textAlign: "center" }}><button className="p-1 btn-success" onClick={() => handleEditClick(x.id)}><FontAwesomeIcon icon={faEdit} /></button>
                                        <button className="p-1 btn-danger" onClick={() => handleDeleteBuilding(x.id)}><FontAwesomeIcon icon={faTrash} /></button>
                                    </td>
                                </tr>
                            )}

                    </tbody>

                </table>
            </div>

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

    async function populateBuildings() {
        try {
            const response = await fetch(`${API_BASE_URL}/buildings/list`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': 'Bearer ' + localStorage.getItem('login-info-token')
                },
                body: JSON.stringify({
                    categoryId: null,
                    pageData: {
                        pageNumber: 1,
                        pageSize: 100000
                    }
                })
            });
            if (response.ok) {
                const data = await response.json();
                setBuildings(data.items);
            } else {
                if (response.status === 401) {
                    navigate("/");
                }
                toast.error('Failed to load building list!');
            }
        } catch (error) {
            console.error('Error loading building list:', error);
            toast.error('Error loading building list!');
        }
    }
}