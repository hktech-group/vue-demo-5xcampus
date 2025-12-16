// 一個 todo 項目的資料結構
export interface TodoData {
    id: number;          // 項目的唯一識別碼
    content: string;     // 項目的內容描述
    completed_at: Date | null;  // 完成時間，若未完成則為 null
}