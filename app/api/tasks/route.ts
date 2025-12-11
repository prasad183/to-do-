import { NextRequest, NextResponse } from 'next/server';
import { readTasks, writeTasks } from '../../../lib/tasks-storage';

// GET - Fetch all tasks
export async function GET() {
  try {
    const tasks = await readTasks();
    return NextResponse.json({ success: true, data: tasks }, { status: 200 });
  } catch (error) {
    console.error('Error fetching tasks:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch tasks' },
      { status: 500 }
    );
  }
}

// POST - Create a new task
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, dueDate, category, priority } = body;

    if (!name || name.trim() === '') {
      return NextResponse.json(
        { success: false, error: 'Task name is required' },
        { status: 400 }
      );
    }

    // Validate that dueDate is not in the past
    if (dueDate) {
      const dueDateObj = new Date(dueDate);
      const today = new Date();
      
      // Set both dates to start of day for accurate comparison
      today.setHours(0, 0, 0, 0);
      dueDateObj.setHours(0, 0, 0, 0);
      
      if (dueDateObj < today) {
        return NextResponse.json(
          { success: false, error: 'Due date cannot be in the past' },
          { status: 400 }
        );
      }
    }

    const tasks = await readTasks();
    const newTask = {
      id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
      name: name.trim(),
      dueDate: dueDate || undefined,
      completed: false,
      category: category || undefined,
      priority: priority || 'medium',
    };

    tasks.push(newTask);
    const success = await writeTasks(tasks);

    if (success) {
      return NextResponse.json(
        { success: true, data: newTask },
        { status: 201 }
      );
    } else {
      return NextResponse.json(
        { success: false, error: 'Failed to save task' },
        { status: 500 }
      );
    }
  } catch (error) {
    console.error('Error creating task:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to create task' },
      { status: 500 }
    );
  }
}

// PUT - Update a task by name
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, newName, ...updates } = body;

    if (!name || name.trim() === '') {
      return NextResponse.json(
        { success: false, error: 'Task name is required to update' },
        { status: 400 }
      );
    }

    const tasks = await readTasks();
    const taskIndex = tasks.findIndex((t: any) => t.name.trim().toLowerCase() === name.trim().toLowerCase());

    if (taskIndex === -1) {
      return NextResponse.json(
        { success: false, error: `Task with name "${name}" not found` },
        { status: 404 }
      );
    }

    // Validate dueDate if provided in update
    if (updates.dueDate) {
      const dueDateObj = new Date(updates.dueDate);
      const today = new Date();
      
      today.setHours(0, 0, 0, 0);
      dueDateObj.setHours(0, 0, 0, 0);
      
      if (dueDateObj < today) {
        return NextResponse.json(
          { success: false, error: 'Due date cannot be in the past' },
          { status: 400 }
        );
      }
    }

    const updatedTask = {
      ...tasks[taskIndex],
      ...updates,
      id: tasks[taskIndex].id, // Preserve original ID
      name: newName ? newName.trim() : tasks[taskIndex].name, // Use newName if provided, otherwise keep original
    };

    tasks[taskIndex] = updatedTask;
    const success = await writeTasks(tasks);

    if (success) {
      return NextResponse.json(
        { success: true, data: updatedTask },
        { status: 200 }
      );
    } else {
      return NextResponse.json(
        { success: false, error: 'Failed to update task' },
        { status: 500 }
      );
    }
  } catch (error) {
    console.error('Error updating task:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to update task' },
      { status: 500 }
    );
  }
}

// DELETE - Delete a task by name
export async function DELETE(request: NextRequest) {
  try {
    const body = await request.json();
    const { name } = body;

    if (!name || name.trim() === '') {
      return NextResponse.json(
        { success: false, error: 'Task name is required to delete' },
        { status: 400 }
      );
    }

    const tasks = await readTasks();
    const taskIndex = tasks.findIndex((t: any) => t.name.trim().toLowerCase() === name.trim().toLowerCase());

    if (taskIndex === -1) {
      return NextResponse.json(
        { success: false, error: `Task with name "${name}" not found` },
        { status: 404 }
      );
    }

    tasks.splice(taskIndex, 1);
    const success = await writeTasks(tasks);

    if (success) {
      return NextResponse.json(
        { success: true, message: 'Task deleted successfully' },
        { status: 200 }
      );
    } else {
      return NextResponse.json(
        { success: false, error: 'Failed to delete task' },
        { status: 500 }
      );
    }
  } catch (error) {
    console.error('Error deleting task:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to delete task' },
      { status: 500 }
    );
  }
}

