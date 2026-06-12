import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    header: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingRight: 20,
        marginBottom: 20,
    },
    screen: {
        flex: 1,
        paddingLeft: 20,
    },

    title: {
        fontSize: 28,
        fontWeight: "bold",
    },
    task: {
        flex: 1,
        fontSize: 18,
        marginLeft: 12,
    },
    btnAdd: {
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: "#5b5bd6",
        alignItems: "center",
        justifyContent: "center",
    },
    icon: {
        color: "white",
        fontSize: 32,
    },
    taskdone: {
        textDecorationLine: "line-through",
        color: "#aaa",
    },
    row: {
        flexDirection: "row",
        alignItems: "center",
        borderWidth: 1,
        borderColor: "#ddd",
        borderRadius: 10,
        padding: 12,
        marginVertical: 6,
        marginRight: 20,
    },
    checkbox: {
        width: 24,
        height: 24,
        borderWidth: 2,
        borderColor: "#888",
        borderRadius: 4,
        alignItems: "center",
        justifyContent: "center",
    },
    check: {
        fontSize: 16,
        color: "#5b5bd6",
    },
    trash: {
        fontSize: 20,
    },
    btnRow: {
        flexDirection: "row",
        alignItems: "center",
        paddingRight: 20,
        marginBottom: 20,
        justifyContent: "space-around"
    },
    btnMenu: {
        height: 45,
        borderRadius: 10,
        borderWidth: 2,
        borderColor: "#ddd",
        backgroundColor: "#fff",
        alignItems: "center",
        justifyContent: "center",
        padding: 2,
    },
    btnFilter: {
        width: 85,
    },
    btnMenuActive: {
        backgroundColor: "#5b5bd6"
    },
    btnMenuText: {
        color: "black",
    },
    btnMenuTextActive: {
        color: "white",
    },
    backdrop: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.5)",
        justifyContent: "center",
        alignItems: "center",
    },
    card: {
        backgroundColor: "#fff",
        width: 300,
        borderRadius: 10,
        borderWidth: 2,
        borderColor: "#ddd",
        padding: 20,
    },
    cardTitle: {
        fontSize: 20,
        fontWeight: "bold",
        textAlign: "center",
        marginBottom: 16,
    },
    cardInput: {
        borderWidth: 2,
        borderColor: "#ddd",
        borderRadius: 10,
        padding: 12,
        marginBottom: 16,
    },
    cardError: {
        color: "red",
        marginBottom: 8,
    },
    modalBtnRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        gap: 12,
        marginTop: 8,
    },
    modalBtn: {
        flex: 1,
        height: 50,
    },
    cardText: {
        fontSize: 18,
        textAlign: "center",
        color: "grey",
    },
    modalBtnDelete:
    {
        backgroundColor: "#fff",
        borderRadius: 0,
        borderWidth: 0,
        flex: 1,
        height: 50,
    },
    textCancel: {
        color: "#5b5bd6",
        fontWeight: "bold",
    },
    textDelete: {
        color: "red",
        fontWeight: "bold",
    },
    empty: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",

    },
    emptyText: {
        fontSize: 16,
        color: "#888",
        marginTop: 12,
    },
});