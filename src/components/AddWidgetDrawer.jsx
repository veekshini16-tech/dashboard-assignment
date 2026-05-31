import { useState } from "react";
import {
  useDispatch,
  useSelector,
} from "react-redux";

import {
  addWidget,
  toggleWidget,
} from "../redux/dashboardSlice";

const AddWidgetDrawer = ({
  open,
  onClose,
}) => {
  const dispatch = useDispatch();

  const categories = useSelector(
    (state) =>
      state.dashboard.categories
  );

  const [activeTab, setActiveTab] =
    useState("CSPM");

  const [widgetName, setWidgetName] =
    useState("");

  const [widgetText, setWidgetText] =
    useState("");

  const [categoryId, setCategoryId] =
    useState("cspm");

  const handleAddWidget = () => {
    if (
      !widgetName.trim() ||
      !widgetText.trim()
    )
      return;
dispatch(
  addWidget({
    categoryId,
    widget: {
      name: widgetName,
      text: widgetText,
      checked: true,
    },
  })
);

    setWidgetName("");
    setWidgetText("");

    onClose();
  };

  return (
    <div
      className={`drawer-overlay ${
        open ? "show" : ""
      }`}
    >
      <div
        className={`drawer ${
          open ? "open" : ""
        }`}
      >
        <div className="drawer-header">
          <h3>Add Widget</h3>

          <button
            onClick={onClose}
          >
            ✕
          </button>
        </div>

        <div className="drawer-content">

          <p>
            Personalise your
            dashboard by adding
            the following widget
          </p>

          <div className="tabs">

            <button
  className={
    activeTab === "CSPM"
      ? "active"
      : ""
  }
  onClick={() => {
    setActiveTab("CSPM");
    setCategoryId("cspm");
  }}
>
  CSPM
</button>

            <button
  className={
    activeTab === "CWPP"
      ? "active"
      : ""
  }
  onClick={() => {
    setActiveTab("CWPP");
    setCategoryId("cwpp");
  }}
>
  CWPP
</button>

            <button
  className={
    activeTab === "Image"
      ? "active"
      : ""
  }
  onClick={() => {
    setActiveTab("Image");
    setCategoryId("registry");
  }}
>
  Image
</button>

            <button
  className={
    activeTab === "Ticket"
      ? "active"
      : ""
  }
  onClick={() => {
  setActiveTab("Ticket");
  setCategoryId("ticket");
}}

>
  Ticket
</button>
          </div>

          <div className="form-group">
            <label>
              Widget Name
            </label>

            <input
              type="text"
              placeholder="Enter Widget Name"
              value={
                widgetName
              }
              onChange={(e) =>
                setWidgetName(
                  e.target.value
                )
              }
            />
          </div>

          <div className="form-group">
            <label>
              Widget Text
            </label>

            <textarea
              placeholder="Enter Widget Text"
              value={
                widgetText
              }
              onChange={(e) =>
                setWidgetText(
                  e.target.value
                )
              }
            />
          </div>

          <div className="form-group">

            <label>
              Category
            </label>

            <select
              value={
                categoryId
              }
              onChange={(e) =>
                setCategoryId(
                  e.target.value
                )
              }
            >
              <option value="cspm">
                CSPM
              </option>

              <option value="cwpp">
                CWPP
              </option>

              <option value="registry">
                Registry Scan
              </option>
            </select>

          </div>

          <div className="widget-checkbox-list">

            <h4>
              Existing Widgets
            </h4>

            {categories.map(
              (category) => (
                <div
                  key={
                    category.id
                  }
                >
                  <h5>
                    {
                      category.name
                    }
                  </h5>

                  {category.widgets.map(
                    (
                      widget
                    ) => (
                      <div
                        className="widget-checkbox"
                        key={
                          widget.id
                        }
                      >
                        <input
                          type="checkbox"
                          checked={
                            widget.checked !== false
                          }
                          onChange={() =>
                            dispatch(
                              toggleWidget(
                                {
                                  categoryId:
                                    category.id,
                                  widgetId:
                                    widget.id,
                                }
                              )
                            )
                          }
                        />

                        <label>
                          {
                            widget.name
                          }
                        </label>

                      </div>
                    )
                  )}
                </div>
              )
            )}

          </div>

        </div>

        <div className="drawer-footer">

          <button
            className="cancel-btn"
            onClick={onClose}
          >
            Cancel
          </button>

          <button
            className="confirm-btn"
            onClick={
              handleAddWidget
            }
          >
            Confirm
          </button>

        </div>
      </div>
    </div>
  );
};

export default AddWidgetDrawer;