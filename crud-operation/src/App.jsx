
import './App.css';
import AddUser from './AddUser';
import { useEffect, useState } from 'react';
import SearchBar from './SearchBar';
import DateRange from './DatePicker';
import CreateUser from './CreateUser';

function App() {
  const [showAddUser, setShowAddUser] = useState(false);
  const [customerToEdit, setCustomerToEdit] = useState(null);
  const [showCreateUser, setShowCreateUser] = useState(false);
  const [showUploadModal, setShowUploadModal] = useState(false);

  const [search, setSearch] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const customersPerPage = 5;

  const [fromDate, setFromDate] = useState(null);
  const [toDate, setToDate] = useState(null);
  const [customers, setCustomers] = useState([]);

  // Open CreateUser component
  const createUser = () => {
    setShowCreateUser(true);
  };

  // Fetch customers
  const getCustomers = async () => {
    try {
      const response = await fetch(
        'http://localhost:8080/getCustomers'
      );

      if (!response.ok) {
        throw new Error('Failed to fetch customers');
      }

      const data = await response.json();
      setCustomers(data);
    } catch (error) {
      console.error(error);
      alert('Something went wrong while fetching customers');
    }
  };

  useEffect(() => {
    getCustomers();
  }, []);

  // Add customer
  const handleAddUser = () => {
    setCustomerToEdit(null);
    setShowAddUser(true);
  };

  // Update customer
  const handleUpdate = (customer) => {
    setCustomerToEdit(customer);
    setShowAddUser(true);
  };

  // Delete customer
  const handleDelete = async (customer) => {
    const userId = customer.userId;

    try {
      const response = await fetch(
        `http://localhost:8080/deleteUser/${userId}`,
        {
          method: 'DELETE',
        }
      );

      if (!response.ok) {
        throw new Error('Failed to delete customer');
      }

      alert('Customer deleted successfully!');

      // Update the list without reloading the page
      setCustomers((previousCustomers) =>
        previousCustomers.filter(
          (item) => item.userId !== userId
        )
      );
    } catch (error) {
      console.error(error);
      alert('Unable to delete customer');
    }
  };

  // Filter customers by keyword and date
  const filteredCustomers = customers.filter((customer) => {
    const searchText = search.toLowerCase();

    const matchesSearch =
      customer.customerName?.toLowerCase().includes(searchText) ||
      customer.location?.toLowerCase().includes(searchText) ||
      customer.orderId?.toString().includes(searchText);

    const customerDate = new Date(customer.createdDate);

    const matchesFromDate =
      !fromDate || customerDate >= fromDate;

    const endOfToDate = toDate
      ? new Date(
        toDate.getFullYear(),
        toDate.getMonth(),
        toDate.getDate(),
        23,
        59,
        59,
        999
      )
      : null;

    const matchesToDate =
      !endOfToDate || customerDate <= endOfToDate;

    return (
      matchesSearch &&
      matchesFromDate &&
      matchesToDate
    );
  });

  // Pagination
  const totalPages = Math.max(
    1,
    Math.ceil(filteredCustomers.length / customersPerPage)
  );

  const startIndex = (currentPage - 1) * customersPerPage;

  const currentCustomers = filteredCustomers.slice(
    startIndex,
    startIndex + customersPerPage
  );

  // Reset page when search or date filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [search, fromDate, toDate]);

  // Show AddUser component
  if (showAddUser) {
    return (
      <AddUser
        customerToEdit={customerToEdit}
        onCancel={() => {
          setCustomerToEdit(null);
          setShowAddUser(false);
        }}
      />
    );
  }

  return (
    <div className="App">
      {showCreateUser ? (
        <CreateUser />
      ) : (
        <>
          <h3>User Management</h3>

          <SearchBar
            search={search}
            setSearch={setSearch}
          />

          <button
            className="CreateUser"
            type="button"
            onClick={createUser}
          >
            Create User
          </button>

          <DateRange
            fromDate={fromDate}
            toDate={toDate}
            setFromDate={setFromDate}
            setToDate={setToDate}
          />

          <div className="userbtn">
            <button
              className="addUser"
              type="button"
              onClick={handleAddUser}
            >
              Add User
            </button>
          </div>

          <h3>Customer List</h3>

          <div className="customer-table">
            <table>
              <thead>
                <tr>
                  <th>Customer Name</th>
                  <th>Age</th>
                  <th>Purchase Id</th>
                  <th>Image</th>
                  <th>Location</th>
                  <th>Created Date</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {currentCustomers.map((customer) => (
                  <tr key={customer.userId}>
                    <td>{customer.customerName}</td>
                    <td>{customer.age}</td>
                    <td>{customer.orderId}</td>

                    <td>
                      <button
                        type="button"
                        onClick={() => setShowUploadModal(true)}
                      >
                        Add Image
                      </button>
                    </td>

                    <td>{customer.location}</td>
                    <td>{customer.createdDate}</td>

                    <td>
                      <div className="updateBtn">
                        <button
                          className="updateCustomer"
                          type="button"
                          onClick={() => handleUpdate(customer)}
                        >
                          Update
                        </button>

                        <button
                          className="deleteCustomer"
                          type="button"
                          onClick={() => handleDelete(customer)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}

                {currentCustomers.length === 0 && (
                  <tr>
                    <td colSpan="7">No customers found</td>
                  </tr>
                )}
              </tbody>
            </table>

            <div className="pagination">
              <button
                className="preBtn"
                onClick={() =>
                  setCurrentPage((page) => page - 1)
                }
                disabled={currentPage === 1}
              >
                Previous
              </button>

              <span>
                Page {currentPage} of {totalPages}
              </span>

              <button
                className="nxtBtn"
                onClick={() =>
                  setCurrentPage((page) => page + 1)
                }
                disabled={currentPage >= totalPages}
              >
                Next
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default App;
