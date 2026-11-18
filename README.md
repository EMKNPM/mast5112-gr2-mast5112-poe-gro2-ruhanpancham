# Chef’s Menu Manager

**Student:** Ruhan Pancham  
**Student Number:** ST10513559  
**Platform:** React Native / Expo / Android

Chef’s Menu Manager is a professional restaurant menu management application for chefs. It allows users to create, edit, search, filter and delete dishes, while automatically calculating live menu statistics. Menu data is stored locally on the Android device.

## Technologies Used

- React Native
- Expo
- JavaScript
- React Hooks
- AsyncStorage
- React Native components and Android-compatible alerts

## Main Features

- Add dishes with name, description, course and price
- Edit existing dishes with automatically populated form fields
- Delete dishes after confirmation
- Persistent local menu storage with AsyncStorage
- Search dishes by name, case-insensitively
- Filter by All Courses, Starter, Main Course or Dessert
- Combine search and course filters
- Clear individual search text or reset all filters
- Empty-menu and no-search-result messages
- Menu statistics for total dishes, average price, starters, main courses and desserts
- South African Rand price formatting
- Modern dark-green, cream, white and gold interface
- Validation for every required menu field
- Success, error and deletion feedback

## Install Dependencies

Requirements:

- Node.js and npm
- Android Studio with an Android emulator, or an Android phone with Expo Go

Open the project folder in a terminal and run:

```bash
npm install
```

## Run on Android

Start the Expo development server:

```bash
npm start
```

Then use one of these options:

- Press `a` in the terminal to open an Android emulator.
- Scan the QR code with Expo Go on an Android device.
- Run directly with:

```bash
npm run android
```

## How the Application Works

1. Tap **+ Add Dish**.
2. Enter the dish name, description, course and positive price.
3. Save the dish to add it to the persistent menu.
4. Use **Edit** or **Delete** on any menu card.
5. Search by dish name and choose a course filter at the top of the Menu screen.
6. Use **Clear** or **Clear Filters** to reset the search.
7. Open **Statistics** in the bottom navigation to view live menu totals.

All menu changes update the menu and statistics immediately. The menu is saved in AsyncStorage and remains available after restarting the app.

## Changelog — From Part 2 to Final POE

### Menu Management
- Added editing for every menu item.
- Added an automatically populated edit form.
- Added confirmed deletion for every menu item.
- Added immediate state updates after add, edit and delete operations.

### Search and Filtering
- Added case-insensitive dish-name search.
- Added All Courses, Starter, Main Course and Dessert filters.
- Added combined search and course filtering.
- Added clear search and clear filters controls.
- Added a friendly no-results state.

### Statistics
- Added a dedicated Statistics screen.
- Added total item count.
- Added average price calculation.
- Added starter, main course and dessert totals.
- Added South African Rand formatting.
- Added safe empty-menu handling.

### Design and Navigation
- Improved the restaurant-inspired visual style.
- Added consistent cream, dark-green, white and gold styling.
- Added menu cards, rounded controls and Android-friendly spacing.
- Added simple bottom navigation between Menu and Statistics.

### Validation and Feedback
- Prevented empty dish names and descriptions.
- Required a course selection.
- Rejected empty, invalid and negative prices.
- Added clear validation messages.
- Added success messages after adding or updating.
- Added confirmed deletion and deletion feedback.

### Data Management
- Added AsyncStorage.
- Added automatic loading and saving.
- Prevented adding duplicate sample dishes.

## Refactoring and Code Organisation

- Expanded `App.js` into the application controller with clear state and event functions.
- Added reusable `MenuItemCard` for consistent menu cards and actions.
- Added reusable `MenuForm` for add and edit operations.
- Added `src/constants.js` for shared courses and storage configuration.
- Added `src/utils/menuUtils.js` for validation, filtering and statistics calculations.
- Added meaningful function names for loading, saving, editing and deleting.
- Removed repeated menu data logic by centralising shared utilities.

## Testing Checklist

The following items can be executed on an Android emulator or physical Android device:

- [ ] Application starts without startup errors.
- [ ] Menu and Statistics navigation works.
- [ ] Empty menu message is shown initially.
- [ ] Empty dish name is rejected.
- [ ] Empty description is rejected.
- [ ] Missing course is rejected.
- [ ] Empty, zero, negative or invalid prices are rejected.
- [ ] Valid dish is added successfully.
- [ ] Added dish appears immediately.
- [ ] Edit button opens the form with existing values.
- [ ] Updating a dish refreshes the menu immediately.
- [ ] Delete asks for confirmation before removing a dish.
- [ ] Cancel delete leaves the dish unchanged.
- [ ] Search is case-insensitive.
- [ ] Search and course filtering work together.
- [ ] Clear Filters restores all dishes.
- [ ] No-results message appears for unmatched searches.
- [ ] Statistics totals update after add, edit and delete.
- [ ] Average price is calculated from all menu items.
- [ ] Empty menu displays zero-safe statistics.
- [ ] Menu remains available after closing and reopening the app.

## Submission Checklist

Before submitting, personally complete:

1. Run the app and complete the testing checklist on Android.
2. Record a 5–8 minute demonstration of add, edit, delete, search, filter and statistics features.
3. Upload the demonstration to YouTube without inventing or fabricating links.
4. Confirm the GitHub repository contains the final project files.
5. Submit the GitHub repository link and YouTube link as required.
