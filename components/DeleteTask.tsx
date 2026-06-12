import { Modal, View, Text } from "react-native";
import { styles } from "../CSS/styles";
import { ButtonMenu } from "./ButtonMenu";

type DeleteTaskProps = {
    modalVisible: boolean;
    onClose: () => void;
    onDelete: () => void;
}
export function DeleteTask({ modalVisible, onClose, onDelete }: DeleteTaskProps) {

    return (
        <Modal visible={modalVisible} transparent statusBarTranslucent animationType="fade">
            <View style={styles.backdrop}>
                <View style={styles.card}>
                    <Text style={styles.cardTitle}>Видалення завдання</Text>
                    <Text style={styles.cardText}>Ви дійсно хочете видалити це завдання?</Text>
                    <View style={styles.modalBtnRow}>
                        <ButtonMenu onPress={onClose} active={false} text="Скасувати" style={styles.modalBtnDelete} textStyle={styles.textCancel} />
                        <ButtonMenu onPress={onDelete} active={false} text="Видалити" style={styles.modalBtnDelete} textStyle={styles.textDelete} />
                    </View>
                </View>
            </View>
        </Modal>
    );
} 