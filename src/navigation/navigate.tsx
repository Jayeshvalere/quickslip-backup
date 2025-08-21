import { CommonActions } from "@react-navigation/native";
import { navigationRef } from "./navigator";

export const navigating = {
  async reset(name?: any, params?: any, stackName?: string) {
    if (await navigationRef?.isReady()) {
      if (stackName) {
        navigationRef.current?.dispatch(
          CommonActions.reset({
            index: 0,
            routes: [
              {
                name: stackName,
                state: { routes: [{ name: name, params: params }] },
              },
            ],
          })
        );
      } else {
        navigationRef.current?.dispatch(
          CommonActions.reset({
            index: 0,
            routes: [{ name: name, params: params }],
          })
        );
      }
    }
  },

  async navigate(name?: any, params?: any, stackName?: string) {
    if (await navigationRef?.isReady()) {
      if (stackName) {
        navigationRef.current?.navigate(stackName, {
          screen: name,
          params: params,
        });
      } else {
        navigationRef.current?.navigate(name, params);
      }
    }
  },
};

// export const navigating = {
//   async reset(name?: any, params?: any) {
//     if (await navigationRef?.isReady()) {
//       navigationRef.current?.dispatch(
//         CommonActions.reset({
//           index: 0,
//           routes: [{ name: name, params: params, }],
//         })
//       );
//     }
//   },
//   async navigate(name?: any, params?: any) {
//     if (await navigationRef?.isReady()) {
//       navigationRef.current?.dispatch(
//         CommonActions.navigate({
//           name: name,
//           params: params,
//         })
//       );
//     }
//   },
// };
