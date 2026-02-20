# PRD (Product Requirements Document)

## 1. 프로젝트 개요
- **이름**: BizTalk AI
- **목표**: 사용자에게 비즈니스 관련 전문적인 상담 및 답변을 제공하는 AI 챗봇 서비스.
- **주요 기능**: 실시간 채팅 인터페이스, Groq API를 활용한 고성능 LLM 연동.

## 2. 기술 스택
- **Frontend**: HTML5, CSS3 (Bootstrap/Material Design), Vanilla JavaScript.
- **Backend**: Python (Flask), Groq API (llama-3.3-70b-versatile).
- **Tooling**: `.env`를 통한 환경 변수 관리.

## 3. 핵심 기능 요구사항
- 사용자는 텍스트 입력창을 통해 질문을 보낼 수 있어야 함.
- AI는 전문적이고 정중한 한국어로 답변해야 함.
- 모바일과 데스크톱 모두에서 사용 가능한 반응형 UI 제공.

## 4. 향후 확장 계획
- 대화 내역 저장 기능 (Database 연동).
- 음성 인식 및 음성 합성 기능 추가.
- 카카오톡/슬랙 등 외부 메신저 연동.
