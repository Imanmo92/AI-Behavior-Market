use linera_sdk::{
    base::{ContractAbi, ServiceAbi},
    Contract, ViewState, views::View,
};
use serde::{Serialize, Deserialize};

pub struct AiBehaviorContract;

#[derive(View, Serialize, Deserialize, Debug, Default)]
pub struct State {
    pub total_behaviors: u64,
}

#[derive(Serialize, Deserialize, Debug)]
pub enum Operation {
    AddBehavior,
}

impl ContractAbi for AiBehaviorContract {
    type Parameters = ();
    type InitializationArgument = ();
    type Operation = Operation;
    type ApplicationCall = ();
}

#[linera_sdk::contract]
impl Contract for AiBehaviorContract {
    type State = State;

    async fn initialize(
        &self,
        _argument: Self::InitializationArgument,
        state: &mut ViewState<Self::State>,
    ) {
        state.total_behaviors.set(0);
    }

    async fn execute_operation(
        &self,
        operation: Self::Operation,
        state: &mut ViewState<Self::State>,
    ) {
        match operation {
            Operation::AddBehavior => {
                let current = state.total_behaviors.get().await.unwrap_or_default();
                state.total_behaviors.set(current + 1);
            }
        }
    }
}
