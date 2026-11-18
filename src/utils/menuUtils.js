export function formatRand(amount) {
  const value = Number(amount) || 0;
  return `R ${value.toFixed(2)}`;
}

export function validateMenuItem(form) {
  const dishName = form.dishName.trim();
  const description = form.description.trim();
  const priceValue = Number(form.price);

  if (!dishName) return 'Dish name is required.';
  if (!description) return 'Description is required.';
  if (!form.course) return 'Please select a course.';
  if (form.price === '' || !Number.isFinite(priceValue) || priceValue <= 0) {
    return 'Price must be a valid positive number.';
  }

  return '';
}

export function calculateStatistics(menuItems) {
  const totalItems = menuItems.length;
  const totalPrice = menuItems.reduce((sum, item) => sum + Number(item.price), 0);

  return {
    totalItems,
    averagePrice: totalItems ? totalPrice / totalItems : 0,
    starters: menuItems.filter((item) => item.course === 'Starter').length,
    mains: menuItems.filter((item) => item.course === 'Main Course').length,
    desserts: menuItems.filter((item) => item.course === 'Dessert').length,
  };
}

export function getFilteredItems(menuItems, searchText, selectedCourse) {
  const search = searchText.trim().toLowerCase();

  return menuItems.filter((item) => {
    const matchesName = item.name.toLowerCase().includes(search);
    const matchesCourse =
      selectedCourse === 'All Courses' || item.course === selectedCourse;
    return matchesName && matchesCourse;
  });
}
