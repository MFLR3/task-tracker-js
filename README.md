# Task Tracker

A simple, clean task management web application built using vanilla HTML, CSS, and JavaScript.

This project demonstrates core frontend fundamentals including DOM manipulation, state management, event handling, and dynamic rendering without the use of any frameworks.

## Overview

The Task Tracker allows users to:

Add new tasks

Mark tasks as complete by clicking anywhere on the row

Delete tasks

Add tasks using the Enter key

The application uses a state-driven rendering approach, where the UI is rebuilt from a central tasks array after every update.

## Features

Add tasks via button or Enter key

Click row to toggle completion

Delete tasks individually

Visual styling for completed items

Responsive layout using modern CSS

Clean, readable code structure

## Tech Stack

HTML5

CSS3

Vanilla JavaScript (ES6)

No external libraries or frameworks were used.

## How It Works

The application maintains an array of task objects:

{
  id: number,
  text: string,
  completed: boolean
}

Each user interaction updates the tasks array, and the renderTasks() function rebuilds the UI based on the current state.

This follows a simple but powerful pattern:

State → Update → Re-render

## Project Structure

task-tracker/
│
├── index.html
├── style.css
└── script.js

[index.html]
Provides the structure of the application including:

Input field

Add button

Task list container

[style.css]
Handles visual presentation including:

Task card styling

Hover effects

Completed state styling

Button styling

[script.js]
Contains:

State management (tasks array)

Task creation logic

Delete functionality

Toggle completion logic

Dynamic rendering

Event listeners

## Key Concepts Demonstrated

DOM selection and manipulation

Event handling

Array methods (push, filter, map)

Conditional rendering

Event propagation control (stopPropagation)

Clean separation of concerns

State-driven UI updates

## Potential Future Improvements

Persist tasks using localStorage

Add filters (All / Active / Completed)

Add edit functionality

Add animations for smoother transitions

Improve accessibility (ARIA attributes, keyboard navigation)

## Learning Objectives

This project was built to strengthen understanding of:

Core JavaScript fundamentals

State management without frameworks

Building interactive UIs from scratch

Debugging event-driven behavior