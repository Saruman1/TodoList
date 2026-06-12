import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { Text, FlatList, Pressable, View } from 'react-native';
import { SafeAreaView, SafeAreaProvider } from 'react-native-safe-area-context';
import { styles } from "./CSS/styles";
import { ButtonMenu } from './components/ButtonMenu';
import { AddTask } from './components/AddTask';
import { DeleteTask } from './components/DeleteTask';
import { Ionicons } from "@expo/vector-icons";
import { useTasks } from './hooks/useTasks';
import { Filter } from './hooks/useTasks';

export default function App() {

  const [filter, setFilter] = useState<Filter>("all");
  const [modalVisibleAdd, setModalVisibleAdd] = useState<boolean>(false);
  const { tasks, taskToDelete, addTask, deleteTask, setTaskToDelete, toggleTask, filterTasks } = useTasks();
  const visibleTasks = filterTasks(tasks, filter);

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.screen}>
        <StatusBar style="auto" />
        <View style={styles.header}>
          <Text style={styles.title}>Todo List</Text>
          <Pressable style={styles.btnAdd} onPress={() => setModalVisibleAdd(true)}>
            <Text style={styles.icon}>+</Text>
          </Pressable>
        </View>

        {/*Modals */}
        <AddTask modalVisible={modalVisibleAdd} onClose={() => setModalVisibleAdd(false)} onCreate={addTask} />
        <DeleteTask modalVisible={taskToDelete !== null} onClose={() => setTaskToDelete(null)} onDelete={() => {
          if (taskToDelete) deleteTask(taskToDelete);
          setTaskToDelete(null);
        }} />

        <View style={styles.btnRow}>
          <ButtonMenu onPress={() => setFilter("all")} active={filter === "all"} text="Всі" style={styles.btnFilter} />
          <ButtonMenu onPress={() => setFilter("active")} active={filter === "active"} text="Активні" style={styles.btnFilter} />
          <ButtonMenu onPress={() => setFilter("done")} active={filter === "done"} text="Виконані" style={styles.btnFilter} />
        </View>
        <FlatList
          data={visibleTasks}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ flexGrow: 1 }}
          ListEmptyComponent={
            <View style={styles.empty}>
              <Ionicons name="clipboard-outline" size={150} color="#8d8de7" />
              <Text style={styles.emptyText}>Список завдань порожній</Text>
            </View>
          }
          renderItem={({ item }) => (
            <View style={styles.row}>
              {/*checkbox */}
              <Pressable style={styles.checkbox} onPress={() => toggleTask(item.id)}>
                {item.done && <Text style={styles.check}>✓</Text>}
              </Pressable>
              {/*text */}
              <Text style={[styles.task, item.done && styles.taskdone]}>{item.title}</Text>


              <Pressable onPress={() => setTaskToDelete(item.id)}>
                {/*Delete */}
                <Ionicons name="trash-outline" size={22} color="#888" />
              </Pressable>
            </View>
          )}
        />

      </SafeAreaView >
    </SafeAreaProvider>
  );
}


