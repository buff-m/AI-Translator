/*
 * @Author: xdh 514850046@qq.com
 * @Date: 2025-12-19 16:04:08
 * @LastEditors: xdh 514850046@qq.com
 * @LastEditTime: 2025-12-23 16:18:12
 * @FilePath: \translator-app-v1-final\src-tauri\src\main.rs
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
// Prevents additional console window on Windows in release, DO NOT REMOVE!!
#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

use serde::{Deserialize, Serialize};

#[derive(Debug, Serialize, Deserialize)]
struct OpenAIMessage {
    role: String,
    content: String,
}

#[derive(Debug, Serialize, Deserialize)]
struct OpenAIRequest {
    model: String,
    messages: Vec<OpenAIMessage>,
    temperature: f32,
}

#[derive(Debug, Serialize, Deserialize)]
struct OpenAIChoice {
    message: OpenAIMessage,
}

#[derive(Debug, Serialize, Deserialize)]
struct OpenAIResponse {
    choices: Vec<OpenAIChoice>,
}

#[tauri::command]
async fn translate_text(text: String, target_language: String, api_key: String) -> Result<String, String> {
    let client = reqwest::Client::new();

    let system_message = format!(
        "You are a professional translator. Translate the following text to {}. Only return the translated text without any explanations or additional content.",
        target_language
    );

    // 打印系统消息
    println!("System message: {} text: {}", system_message, text);

    let request_body = OpenAIRequest {
        // model: "gpt-3.5-turbo".to_string(),
        model: "deepseek-chat".to_string(),
        messages: vec![
            OpenAIMessage {
                role: "system".to_string(),
                content: system_message,
            },
            OpenAIMessage {
                role: "user".to_string(),
                content: text,
            },
        ],
        temperature: 0.3,
    };

    println!("Request body: {:?}", request_body);

    let response = client
        // .post("https://api.openai.com/v1/chat/completions")
        .post("https://api.deepseek.com/v1/chat/completions")
        .header("Content-Type", "application/json")
        .header("Authorization", format!("Bearer {}", api_key))
        .json(&request_body)
        .send()
        .await
        .map_err(|e| format!("Request failed: {}", e))?;

    if !response.status().is_success() {
        let status = response.status();
        let error_text = response.text().await.unwrap_or_default();
        return Err(format!("API Error ({}): {}", status, error_text));
    }

    let openai_response: OpenAIResponse = response
        .json()
        .await
        .map_err(|e| format!("Failed to parse response: {}", e))?;

    openai_response
        .choices
        .first()
        .map(|choice| choice.message.content.clone())
        .ok_or_else(|| "No translation returned".to_string())
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_http::init())
        .invoke_handler(tauri::generate_handler![translate_text])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}

fn main() {
    run();
}
