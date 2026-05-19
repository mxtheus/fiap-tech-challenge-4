import {
    FlatList,
    StyleSheet,
    Text,
    View
} from "react-native";

import { User } from "../../services/user";
import { theme } from "../../styles/theme";
import Button from "../ui/Button";
import UserCard from "./UserCard";

type Props = {
    users: User[]
    loadingMore: boolean
    onLoadMore: () => void
    onEdit: (user: User) => void
    onBlock: (user: User) => void
    onActivate: (user: User) => void
}

function UsersList({
    users,
    loadingMore,
    onLoadMore,
    onEdit,
    onBlock,
    onActivate
}: Props) {
    return (
        <FlatList
            data={users}
            keyExtractor={item => item._id}
            contentContainerStyle={styles.list}
            showsVerticalScrollIndicator={false}
            onEndReached={onLoadMore}
            onEndReachedThreshold={0.4}
            ListFooterComponent={
                loadingMore ? (
                    <View style={styles.loadMore}>
                        <Text style={styles.stateText}>
                            Carregando mais...
                        </Text>
                    </View>
                ) : null
            }
            renderItem={({ item }) => (
                <UserCard
                    user={item}
                    actions={
                        <View style={styles.actions}>
                            <Button
                                size="sm"
                                onPress={() => onEdit(item)}
                            >
                                Editar
                            </Button>

                            {item.isActive ? (
                                <Button
                                    size="sm"
                                    variant="danger"
                                    onPress={() => onBlock(item)}
                                >
                                    Bloquear
                                </Button>
                            ) : (
                                <Button
                                    size="sm"
                                    variant="secondary"
                                    onPress={() => onActivate(item)}
                                >
                                    Ativar
                                </Button>
                            )}
                        </View>
                    }
                />
            )}
        />
    )
}

export default UsersList;

const styles = StyleSheet.create({
    list: {
        padding: 16,
        gap: 16,
        paddingBottom: 120
    },
    actions: {
        flexDirection: "row",
        flexWrap: "wrap",
        gap: 8
    },
    loadMore: {
        paddingVertical: 20,
        alignItems: "center"
    },
    stateText: {
        color: theme.colors.secondary
    }
});