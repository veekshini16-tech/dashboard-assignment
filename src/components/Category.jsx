import WidgetCard from "./WidgetCard";

const Category = ({
  category,
  onAddWidget,
}) => {
  return (
    <section className="category-section">
      <h2>{category.name}</h2>

      <div className="widgets-grid">
        {category.widgets
          .filter(
            (widget) =>
              widget.checked !== false
          )
          .map((widget) => (
            <WidgetCard
              key={widget.id}
              widget={widget}
              categoryId={category.id}
            />
          ))}

        <div
          className="add-widget-card"
          onClick={onAddWidget}
        >
          <button>
            + Add Widget
          </button>
        </div>
      </div>
    </section>
  );
};

export default Category;