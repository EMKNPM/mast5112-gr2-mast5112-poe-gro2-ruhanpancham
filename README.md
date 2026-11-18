# CHEF'S MENU MANAGER
## Final Portfolio of Evidence – MAST5112

*Student Name:* Ruhan Pancham  
*Student Number:* ST10513559  
*Module:* MAST5112  
*Project:* Chef's Menu Manager  
*Application Type:* React Native Mobile Application  
*Platform:* Android  
*Development Environment:* Visual Studio Code 
YOUTUBE VID https://youtu.be/b2-F9Ixn9To?si=NEefTdToBwRlCC0i

---

## 1. Project Overview

Chef's Menu Manager is a React Native Android application developed to help restaurant chefs manage their restaurant menus efficiently.

The application was originally developed in Part 2 of the Portfolio of Evidence (POE). The final version builds on the original application by introducing additional functionality, improving the user interface and enhancing the overall user experience.

The application allows the chef to add, view, edit, update and delete menu items. It also provides search and filtering functionality, as well as a statistics section that displays useful information about the restaurant's menu.

The application uses React Native components to create an interactive mobile interface. React Native supports reusable components and provides built-in elements for displaying information and handling user input (React Native, n.d.).

## 2. Application Objectives

The main objectives of Chef's Menu Manager are to:

- Provide a simple way to manage restaurant menu items.
- Allow the chef to add new dishes.
- Allow existing dishes to be edited and updated.
- Allow unwanted dishes to be deleted.
- Provide search functionality to locate dishes quickly.
- Filter menu items according to their course.
- Display useful menu statistics.
- Improve the application's appearance and usability.
- Maintain menu information using local data storage.

## 3. Technologies Used

The following technologies and tools are used in the development of the application:

| Technology | Purpose |
|---|---|
| React Native | Development of the mobile application |
| JavaScript | Application programming and functionality |
| Expo | Development and running of the application |
| Visual Studio Code | Code editor and development environment |
| Android | Target mobile platform |
| AsyncStorage | Local persistent storage of menu information |
| GitHub | Source code management and version control |
| Node.js and npm | Dependency management and development commands |

React Native provides core components such as View, Text, TextInput, Pressable and FlatList, which support the application's interface and interactions (React Native, n.d.).

AsyncStorage provides persistent key-value storage for React Native applications, allowing information to remain available after the application is closed (React Native Async Storage, n.d.).

## 4. Main Application Features

### 4.1 Menu Management

The application provides menu management functionality, allowing the chef to:

- Add new menu items.
- View all existing menu items.
- Edit existing menu items.
- Update dish information.
- Delete menu items.
- Confirm deletion before removing a dish.

Each menu item contains the following information:

- Dish Name
- Description
- Course
- Price

The available courses are:

- Starter
- Main Course
- Dessert

Changes made to menu items are reflected in the displayed menu.

### 4.2 Search Functionality

The application includes a search feature that allows the chef to search for menu items by their names.

The search functionality:

- Allows the chef to enter a dish name.
- Supports case-insensitive searching.
- Updates displayed results according to the search input.
- Displays an appropriate message when no matching items are found.

### 4.3 Course Filtering

The application allows menu items to be filtered according to their course.

Available filtering options:

- All Courses
- Starter
- Main Course
- Dessert

The chef can also clear the selected search and filter options to display all menu items again.

Search and filtering can be used together.

### 4.4 Menu Statistics

The application includes a statistics section that provides an overview of the restaurant's menu.

The statistics include:

- Total number of menu items.
- Average price of all menu items.
- Number of Starter dishes.
- Number of Main Course dishes.
- Number of Dessert dishes.

Statistics are calculated using the available menu information and should update when menu items are added, edited or deleted.

All menu prices are displayed in South African Rand (R).

### 4.5 Data Storage

The application uses local storage to retain menu information.

AsyncStorage is used as a persistent key-value storage solution for React Native applications (React Native Async Storage, n.d.).

This allows menu information to remain available when the application is closed and reopened.

## 5. User Interface and Design Improvements

The final application uses a restaurant-inspired design intended to provide a professional and user-friendly experience.

The design improvements include:

- A consistent colour scheme.
- Improved spacing and alignment.
- Clear headings and labels.
- Readable text.
- Consistent button styling.
- Organised menu item cards.
- Improved navigation.
- A dedicated statistics section.
- Clear success and error messages.

The interface is designed to make the application's main features easy to access and understand.

## 6. Input Validation and User Feedback

Input validation is included to help prevent incorrect menu information from being saved.

The application checks that:

- The dish name is provided.
- The description is provided.
- A course is selected.
- The price is entered.
- The price is a valid positive number.
- Negative prices are not accepted.

The application also provides feedback through messages when users perform actions such as adding, updating or deleting menu items.

Confirmation messages help prevent accidental deletion of menu items.

## 7. Project Structure

The project is organised into separate files and folders to improve code readability and maintainability.

The main project structure is:

text
CHEFS-MENU-MANAGER/
│
├── .expo/
│
├── assets/
│
├── dist/
│
├── node_modules/
│
├── src/
│   ├── components/
│   │   ├── MenuItemCard.js
│   │   └── MenuForm.js
│   │
│   ├── constants/
│   │   └── index.js
│   │
│   └── utils/
│       └── menuUtils.js
│
├── .gitignore
├── App.js
├── app.json
├── index.js
├── LICENSE
├── package.json
├── package-lock.json
└── README.md


The structure separates the main application, reusable components, constants and utility functions.

This organisation makes the application easier to maintain and allows functionality to be reused across different sections.

## 8. Installation and Running Instructions

### Requirements

Before running the application, ensure that the following are installed:

- Node.js
- npm
- Visual Studio Code
- Expo development environment
- Android Studio and Android Emulator, or a compatible Android device.

### Step 1: Open the project

Open the Chef's Menu Manager project folder in Visual Studio Code.

### Step 2: Install dependencies

Open the integrated terminal and enter:

bash
npm install


### Step 3: Start the application

Run the following command:

bash
npm start


This starts the Expo development server.

Expo displays a QR code that can be used to open the application on a supported device. An Android emulator can also be opened by pressing the A key in the Expo terminal (Expo, n.d.).

### Step 4: Run on Android

To use an Android emulator:

1. Open Android Studio.
2. Start an Android virtual device.
3. Return to the Expo terminal.
4. Press A.
5. Wait for the application to load.

Alternatively, use a compatible physical Android device with Expo Go.

For projects requiring native dependencies or a custom development client, Expo also supports development builds (Expo, n.d.).

## 9. Changelog – Changes Implemented Since Part 2

The following changes describe the functionality and improvements introduced for the final version of the application.

### Version 1.0 – Part 2

The original Part 2 application provided the foundation for the Chef's Menu Manager project.

The original functionality included:

- Adding menu items.
- Entering dish names.
- Entering dish descriptions.
- Selecting menu courses.
- Entering dish prices.
- Displaying menu items.

### Version 2.0 – Final POE

The following enhancements were introduced for the final application:

*Menu Management*
- Added functionality to edit existing menu items.
- Added functionality to update menu information.
- Added functionality to delete menu items.
- Added deletion confirmation messages.
- Improved menu updates after changes.

*Search and Filtering*
- Added a search bar for finding dishes by name.
- Added case-insensitive search functionality.
- Added course filtering.
- Added an All Courses option.
- Added the ability to clear search and filter selections.
- Added feedback for searches with no matching results.

*Menu Statistics*
- Added total menu item calculations.
- Added average menu price calculations.
- Added Starter item counts.
- Added Main Course item counts.
- Added Dessert item counts.
- Added automatic statistics updates.

*User Interface Improvements*
- Improved the overall application appearance.
- Introduced consistent styling.
- Improved menu item presentation.
- Improved spacing and alignment.
- Improved navigation between application sections.
- Improved user feedback messages.

*Validation Improvements*
- Added required-field validation.
- Added price validation.
- Prevented negative prices.
- Improved error messages.
- Added success messages for user actions.

*Data Management*
- Improved menu data management.
- Added persistent local storage using AsyncStorage.
- Improved the handling of menu information.

## 10. Refactoring and Code Organisation

Refactoring was performed to improve the organisation, readability and maintainability of the application.

The following improvements were introduced:

### Reusable Components

The application uses reusable components such as MenuItemCard and MenuForm.

This reduces repeated interface code and makes it easier to maintain the application.

### Reusable Functions

Utility functions were organised separately to handle repeated operations.

Examples include:

- Calculating menu statistics.
- Formatting prices.
- Filtering menu items.
- Validating menu information.

### Improved Variable and Function Names

Meaningful names were used to make the code easier to understand.

This improves readability and makes it easier to identify the purpose of different variables and functions.

### Improved File Organisation

The application code was separated into components, constants and utility functions.

This makes the project easier to navigate and maintain.

### Improved Error Handling

Validation and user feedback were improved to help prevent invalid information and provide clear messages when users interact with the application.

These changes improve the application's maintainability and overall code quality.

## 11. Testing Checklist

The following checklist should be completed before final submission.

| Test | Expected result | Status |
|---|---|---|
| Add a menu item | New item appears in the menu | To test |
| Edit a menu item | Existing information can be changed | To test |
| Update a menu item | Updated information appears immediately | To test |
| Delete a menu item | Selected item is removed after confirmation | To test |
| Search by dish name | Matching items are displayed | To test |
| Search using different letter cases | Matching items are still found | To test |
| Filter by Starter | Only Starter items appear | To test |
| Filter by Main Course | Only Main Course items appear | To test |
| Filter by Dessert | Only Dessert items appear | To test |
| Clear filters | All menu items appear again | To test |
| View total menu items | Correct total is displayed | To test |
| View average price | Correct average is displayed | To test |
| View course statistics | Correct course totals are displayed | To test |
| Empty dish name | Validation message appears | To test |
| Invalid price | Validation message appears | To test |
| Negative price | Price is rejected | To test |
| Restart application | Saved menu items remain available | To test |

All tests must be performed on the running application before submission. Update the testing statuses according to the actual results.

## 12. Conclusion

The final version of Chef's Menu Manager builds on the original application developed in Part 2.

The additional menu management, search, filtering and statistics functionality provides the chef with more control over restaurant menu information.

The improvements to the user interface, validation, data storage and code organisation contribute to a more complete and user-friendly application.

The final application demonstrates the use of React Native development techniques, reusable components, functions, state management and local data storage.

## 13. References

Expo. n.d. Start developing. Available at: https://docs.expo.dev/get-started/start-developing/ [accessed 18 November 2026].

Expo. n.d. Set up your environment. Available at: https://docs.expo.dev/get-started/set-up-your-environment/ [accessed 18 November 2026].

React Native. n.d. Core Components and APIs. Available at: https://reactnative.dev/docs/components-and-apis [accessed 18 November 2026].

React Native Async Storage. n.d. React Native Async Storage. Available at: https://github.com/react-native-async-storage/async-storage [accessed 18 November 2026].

---

*END OF README*

*Student:* Ruhan Pancham  
*Student Number:* ST10513559  
*Module:* MAST5112  
*Project:* Chef's Menu Manager
