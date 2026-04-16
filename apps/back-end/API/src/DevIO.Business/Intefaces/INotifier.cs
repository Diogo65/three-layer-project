using DevIO.Business.Notificacoes;

namespace DevIO.Business.Intefaces
{
    public interface INotifier
    {
        bool HasNotifications();
        List<Notification> GetNotifications();
        void Handle(Notification notification);
    }
}