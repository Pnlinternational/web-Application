import { Link } from "@tanstack/react-router";
import { useHomeCategories } from "@/features/home/queries";

/** Desktop sub-navbar under the header; scrolls sideways if it overflows, never wraps. */
export function CategoryBar() {
  const { data: categories = [] } = useHomeCategories();

  return (
    <nav aria-label="Categories" className="hidden border-t border-tint desktop:block">
      <div className="mx-auto flex h-12 w-full max-w-320 items-center gap-6 overflow-x-auto px-10 text-label font-medium whitespace-nowrap [scrollbar-width:none]">
        {categories.map((category) => (
          <Link
            key={category.id}
            to="/categories/$slug"
            params={{ slug: category.slug }}
            className="rounded-xs text-ink hover-pointer:text-primary"
          >
            {category.name}
          </Link>
        ))}
        <Link to="/categories" className="ml-auto rounded-xs font-semibold text-primary">
          All categories
        </Link>
      </div>
    </nav>
  );
}
