import "./BuildingCategories.css";
import "./Table.css";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEdit, faTrash, faPlus } from "@fortawesome/free-solid-svg-icons";
import { Modal } from "../components/Modal";
import { confirmAlert } from 'react-confirm-alert';
import 'react-confirm-alert/src/react-confirm-alert.css';
import { toast, ToastContainer, Flip } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './admin.css';
import { API_BASE_URL } from '../config/apiConfig';
import { BCategory } from "../types/interfaces.ts";


export default function BuildingCategories() {
    const [categories, setCategories] = useState<BCategory[]>();
    const [showModal, setShowModal] = useState<boolean>(false);
    const [editCategory, setEditCategory] = useState<BCategory>();
    const navigate = useNavigate();

    useEffect(() => {
        if (new Date(localStorage.getItem('login-info-expires') || '2000-01-01T00:00:00Z') < new Date()) {
            navigate("/");
        }
        setShowModal(false);
        populateCategories();
    }, []);

    const handleEditClick = function (item: BCategory) {
        return () => {
            setShowModal(true);
            setEditCategory({ ...item });
        }
    }

    const updateCategory = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value, type, checked } = e.target;
        if (!editCategory)
            return;
        setEditCategory({
            ...editCategory,
            [name]: type === 'checkbox' ? checked : type === 'number' ? Number(value) : value
        });
    }

    const handleDeleteClick = function (item: BCategory) {
        return () => {
            confirmAlert({
                title: 'Confirm Delete',
                message: `Are you sure you want to delete "${item.name}"?`,
                buttons: [
                    {
                        label: 'Yes',
                        onClick: () => deleteCategory(item.id)
                    },
                    {
                        label: 'No',
                        onClick: () => { }
                    }
                ]
            });
        }
    }

    const deleteCategory = async (id: number) => {
        try {
            const response = await fetch(`${API_BASE_URL}/categories/${id}`, {
                method: 'DELETE',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': 'Bearer ' + localStorage.getItem('login-info-token')
                }
            });
            if (response.ok) {
                populateCategories(); // Refresh the list
                toast.success('Category deleted successfully!');

            } else {
                if (response.status === 401) {
                    navigate("/");
                }
                toast.error('Failed to delete category!');
            }
        } catch (error) {
            console.error('Error deleting category:', error);
            toast.error('Error deleting category!');
        }
    }


    const handleAddClick = () => {
        const tmp = { id: 0, name: '', viewOrder: 1, type: 1, isActive: true }
        setEditCategory(tmp);
        setShowModal(true);
    }

    const handleCloseModal = () => {
        setShowModal(false);
        setEditCategory(undefined);
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const response = await fetch(`${API_BASE_URL}/categories/save`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': 'Bearer ' + localStorage.getItem('login-info-token')
                },
                body: JSON.stringify(editCategory)
            });
            if (response.ok) {
                const status = await response.json();
                if (status.success) {
                    populateCategories();
                    handleCloseModal();
                    toast.success(status.message);
                    return;
                }
                toast.error(status.message);

            } else {
                if (response.status === 401) {
                    navigate("/");
                }
                toast.error('Failed to save the category!');
            }
        } catch (error) {
            console.error('Error saving category:', error);
            toast.error('Error saving category!');
        }

    }
    const preventDefaultOnEnter = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            e.preventDefault();
        }
    }

    return (
        <div className="centered-limited-div">
            <div>
                <h2>BUILDING CATEGORIES</h2>
                <hr></hr>
            </div>

            <div>

                <table className="admin-table">
                    <thead>
                        <tr><th colSpan={5} className="txt-right"><button className="p-1 mx-3 btn-success" onClick={handleAddClick}><FontAwesomeIcon icon={faPlus} /></button></th></tr>
                        <tr className="admin-table-header">
                            <th className="txt-left">Category Name</th>
                            <th>Type</th>
                            <th>View Order</th>
                            <th>Is Active</th>
                            <th className="admin-column-action" style={{ width: "100px" }}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {categories == undefined || categories?.length == 0 ? <tr><td className="txt-center" colSpan={5}>No Data</td></tr> :
                            categories.map(x =>
                                <tr key={x.id.toString()}>
                                    <td className="txt-left">{x.name}</td>
                                    <td style={{textAlign:"center"}}>{x.type == 1 ? "Архитектура" : "Интериор"}</td>
                                    <td style={{textAlign:"center"}}>{x.viewOrder.toString()}</td>
                                    <td style={{textAlign:"center"}}>{x.isActive ? "yes" : "no"}</td>
                                    <td style={{textAlign:"center"}}><button className="p-1 btn-success" onClick={handleEditClick(x)}><FontAwesomeIcon icon={faEdit} /></button>
                                        <button className="p-1 btn-danger" onClick={handleDeleteClick(x)}><FontAwesomeIcon icon={faTrash} /></button>
                                    </td>
                                </tr>
                            )}

                    </tbody>

                </table>
            </div>
            <Modal
                isOpen={showModal || false}
                onClose={handleCloseModal}
                title={editCategory ? "Edit Category" : "Add Category"}
            >
                <form onSubmit={handleSubmit} onKeyDown={preventDefaultOnEnter}>
                    <div style={{ marginBottom: '1rem' }}>
                        <label htmlFor="name">Category Name:</label>
                        <input
                            type="text"
                            id="name"
                            name="name"
                            defaultValue={editCategory?.name || ''}
                            onChange={updateCategory}
                            style={{ width: '100%', padding: '0.5rem', marginTop: '0.25rem' }}
                        />
                    </div>
                    <div style={{ marginBottom: '1rem' }}>
                        <label htmlFor="viewOrder">View Order:</label>
                        <input
                            type="number"
                            id="viewOrder"
                            name="viewOrder"
                            defaultValue={editCategory?.viewOrder || 0}
                            min={0}
                            onChange={updateCategory}
                            style={{ width: '100%', padding: '0.5rem', marginTop: '0.25rem' }}
                        />
                    </div>
                    <div style={{ marginBottom: "1rem" }}>
                        <label htmlFor="type">Type:</label>
                        <select
                            id="type"
                            name="type"
                            defaultValue={(editCategory as any)?.type ?? "1"}
                            onChange={(e) =>
                                updateCategory(e as unknown as React.ChangeEvent<HTMLInputElement>)
                            }
                            style={{ width: "100%", padding: "0.5rem", marginTop: "0.25rem" }}
                        >
                            <option value="1">Архитектура</option>
                            <option value="2">Интериор</option>
                        </select>
                    </div>
                    <div style={{ marginBottom: '1rem' }}>
                        <label>
                            <input
                                name="isActive"
                                type="checkbox"
                                defaultChecked={editCategory?.isActive || false}
                                onChange={updateCategory}
                                style={{ marginRight: '0.5rem' }}
                            />
                            Is Active
                        </label>
                    </div>
                    <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
                        <button type="button" className="btn-cancel" onClick={handleCloseModal}>Cancel</button>
                        <button type="submit" className="btn-save">Save</button>
                    </div>
                </form>
            </Modal>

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

    async function populateCategories() {
        try {
            const response = await fetch(`${API_BASE_URL}/categories/list`);
            if (response.ok) {
                const data = await response.json();
                setCategories(data);
            } else {
                if (response.status === 401) {
                    navigate("/");
                }
                toast.error('Failed to load categorires!');
            }
        } catch (error) {

            console.error('Error loading categories:', error);
            toast.error('Error loading categories!');
        }
    }

}
