use linera_sdk::{service, Service, View};
use linera_sdk::base::Session;

service!();

pub struct AiService;

#[async_trait::async_trait]
impl Service for AiService {
    type Parameters = ();
    type Initialization = ();
    type Query = Vec<u8>;
    type Response = Vec<u8>;

    async fn new(_: Session, _: Self::Initialization) -> Self {
        AiService
    }

    async fn handle_query(
        &self,
        _query: Self::Query,
    ) -> Self::Response {
        b"AI service is alive".to_vec()
    }
}
