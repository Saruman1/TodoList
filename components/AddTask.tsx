import { Modal, View, Text, Pressable, TextInput } from "react-native";
import { styles } from "../CSS/styles";
import { ButtonMenu } from "./ButtonMenu";
import { useState } from "react";


type AddTaskProps = {
    modalVisible: boolean;
    onClose: () => void;
    onCreate: (title: string) => void;
}
export function AddTask({ modalVisible, onClose, onCreate }: AddTaskProps) {
    const [text, setText] = useState<string>("");
    const [error, setError] = useState<string>("");

    const handleCreate = () => {
        const trimmed = text.trim();
        if (!trimmed) {
            setError("Введіть назву завдання");
            return;
        }
        onCreate(trimmed);
        handleClose();
    }

    const handleClose = () => {
        setText("");
        setError("");
        onClose();
    };
    return (
        <Modal visible={modalVisible} transparent statusBarTranslucent animationType="fade">
            <View style={styles.backdrop}>
                <View style={styles.card}>
                    <Text style={styles.cardTitle}>Нове завдання</Text>
                    <TextInput
                        style={styles.cardInput}
                        value={text}
                        onChangeText={setText}
                        placeholder="Введіть назву завдання"
                        autoFocus
                    />
                    {error && <Text style={styles.cardError}>{error}</Text>}
                    <View style={styles.modalBtnRow}>
                        <ButtonMenu onPress={handleClose} active={false} text="Скасувати" style={styles.modalBtn} textStyle={styles.textCancel} />
                        <ButtonMenu onPress={handleCreate} active={true} text="Створити" style={styles.modalBtn} textStyle={{ fontWeight: "bold" }} />
                    </View>
                </View>
            </View>
        </Modal>
    );
}