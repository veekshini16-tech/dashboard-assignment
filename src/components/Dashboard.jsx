import { useState } from "react";
import { useSelector } from "react-redux";

import { FiRefreshCw } from "react-icons/fi";
import { HiOutlineDotsVertical } from "react-icons/hi";
import { IoTimeOutline } from "react-icons/io5";

import Category from "./Category";
import SearchBar from "./SearchBar";
import AddWidgetDrawer from "./AddWidgetDrawer";

const Dashboard = () => {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const { categories, searchTerm } = useSelector(
    (state) => state.dashboard
  );

  const filteredCategories =
  categories
    .map((category) => ({
      ...category,
      widgets:
        category.widgets.filter(
          (widget) =>
            widget.name
              .toLowerCase()
              .includes(
                searchTerm.toLowerCase()
              )
        ),
    }))
    .filter(
      (category) =>
        category.widgets.length > 0
    );
  return (
    <div className="dashboard-container">

      <div className="breadcrumb">
        Home &gt; Dashboard V2
      </div>

      <div className="dashboard-header">

        <h1>CNAPP Dashboard</h1>

        <div className="dashboard-actions">

          <button
            className="add-widget-btn"
            onClick={() =>
              setDrawerOpen(true)
            }
          >
            + Add Widget
          </button>

          <button className="icon-btn">
            <FiRefreshCw />
          </button>

          <button className="icon-btn">
            <HiOutlineDotsVertical />
          </button>

          <button className="time-btn">
            <IoTimeOutline />
            Last 2 days
          </button>

        </div>

      </div>

      <SearchBar />

      {filteredCategories.map(
        (category) => (
          <Category
            key={category.id}
            category={category}
            onAddWidget={() =>
              setDrawerOpen(true)
            }
          />
        )
      )}

      <AddWidgetDrawer
        open={drawerOpen}
        onClose={() =>
          setDrawerOpen(false)
        }
      />
    </div>
  );
};

export default Dashboard;