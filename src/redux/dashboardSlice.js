import { createSlice } from "@reduxjs/toolkit";
import dashboardData from "../data/dashboardData";

const savedDashboard = JSON.parse(
  localStorage.getItem("dashboardData")
);

const dashboardSlice = createSlice({
  name: "dashboard",

  initialState: {
    categories: savedDashboard || dashboardData,
    searchTerm: "",
  },

  reducers: {
    addWidget: (state, action) => {
      const { categoryId, widget } = action.payload;

      const category = state.categories.find(
        (cat) => cat.id === categoryId
      );

      if (category) {
        category.widgets.push({
          id: Date.now(),
          checked: true,
          ...widget,
        });

        localStorage.setItem(
          "dashboardData",
          JSON.stringify(state.categories)
        );
      }
    },

    removeWidget: (state, action) => {
      const { categoryId, widgetId } =
        action.payload;

      const category = state.categories.find(
        (cat) => cat.id === categoryId
      );

      if (category) {
        category.widgets =
          category.widgets.filter(
            (widget) =>
              widget.id !== widgetId
          );

        localStorage.setItem(
          "dashboardData",
          JSON.stringify(state.categories)
        );
      }
    },

    toggleWidget: (state, action) => {
      const { categoryId, widgetId } =
        action.payload;

      const category = state.categories.find(
        (cat) => cat.id === categoryId
      );

      if (!category) return;

      const widget = category.widgets.find(
        (w) => w.id === widgetId
      );

      if (widget) {
        widget.checked = !widget.checked;
      }

      localStorage.setItem(
        "dashboardData",
        JSON.stringify(state.categories)
      );
    },

    setSearchTerm: (state, action) => {
      state.searchTerm = action.payload;
    },
  },
});

export const {
  addWidget,
  removeWidget,
  toggleWidget,
  setSearchTerm,
} = dashboardSlice.actions;

export default dashboardSlice.reducer;