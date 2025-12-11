use linera_sdk::{
    abi::ContractAbi,
    Contract,
    ContractRuntime,
};
use async_trait::async_trait;

// ----------------------
// تعریف ABI
// ----------------------
pub struct AiAbi;

impl ContractAbi for AiAbi {
    type Parameters = ();
    type InitializationArgument = ();
    type InstantiationArgument = ();
    type Operation = ();
    type Response = ();
    type Event = ();
}

// ----------------------
// کانترکت
// ----------------------
pub struct AiContract;

// ----------------------
// پیاده‌سازی کانترکت
// ----------------------
#[async_trait]
impl Contract for AiContract {
    type Abi = AiAbi;

    async fn load(_runtime: ContractRuntime<Self>) -> Self {
        AiContract
    }

    async fn instantiate(
        &mut self,
        _argument: <Self as ContractAbi>::InstantiationArgument,
    ) {
        // nothing
    }

    async fn execute_operation(
        &mut self,
        _operation: <Self as ContractAbi>::Operation,
    ) -> <Self as ContractAbi>::Response {
        ()
    }

    async fn execute_message(
        &mut self,
        _message: <Self as ContractAbi>::Message,
    ) {
        // nothing
    }

    async fn store(self) {
        // nothing
    }
}
