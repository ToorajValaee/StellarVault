namespace StellarVault.UI.Services;

/// <summary>Public error text must never contain exception messages or stacks.</summary>
public static class VaultUserErrors
{
    public static string Describe(Exception error) => error switch
    {
        OperationCanceledException => "The operation was interrupted. Check its status before trying again. Reference: SV-CANCELLED.",
        UnauthorizedAccessException => "Access could not be verified. Unlock the intended vault and check your permissions. Reference: SV-ACCESS.",
        System.Security.Cryptography.CryptographicException => "The encrypted data could not be unlocked or verified. Check your passphrase and selected vault. Reference: SV-CRYPTO.",
        _ => "We could not complete or verify this operation. Check the network and recovery status before trying again. Reference: SV-OPERATION."
    };
}
